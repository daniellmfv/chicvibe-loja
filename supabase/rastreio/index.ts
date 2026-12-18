// Função "rastreio" do Supabase (Edge Function) da Chic Vibe.
// Busca o rastreio no Cainiao (AliExpress) e devolve em formato simples para a página da loja.
// Não usa nenhuma chave secreta.
// No painel do Supabase, deixe "Verify JWT" (Enforce JWT verification) DESLIGADO para esta função.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
};

function resposta(obj: unknown, status = 200, cache = 0) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      ...CORS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cache ? `public, max-age=${cache}` : "no-store",
    },
  });
}

function texto(v: unknown): string {
  return typeof v === "string" ? v.trim() : v == null ? "" : String(v);
}

function dataISO(e: Record<string, unknown>): string {
  const t = Number(e.time);
  if (t > 1e11) return new Date(t).toISOString();
  const s = texto(e.timeStr || e.eventTime || e.date);
  if (!s) return "";
  const d = new Date(s.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? "" : "+08:00"));
  return isNaN(d.getTime()) ? s : d.toISOString();
}

async function cainiao(codigo: string) {
  const url = `https://global.cainiao.com/global/detail.json?mailNos=${encodeURIComponent(codigo)}&lang=pt&language=pt-BR`;
  const r = await fetch(url, {
    headers: {
      "Accept": "application/json, text/plain, */*",
      "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      "Referer": "https://global.cainiao.com/newDetail.htm?mailNoList=" + encodeURIComponent(codigo),
    },
  });
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  const m = j && Array.isArray(j.module) ? j.module[0] : null;
  if (!m) return null;
  const lista: Record<string, unknown>[] = Array.isArray(m.detailList) ? m.detailList : [];
  const eventos = lista.map((e) => ({
    data: dataISO(e),
    texto: texto(e.standerdDesc || e.desc || e.description),
    detalhe: texto(e.desc && e.standerdDesc && e.desc !== e.standerdDesc ? e.desc : ""),
    local: texto((e.group as Record<string, unknown> | undefined)?.nodeDesc || e.location || e.city),
  })).filter((e) => e.texto);
  eventos.sort((a, b) => (b.data > a.data ? 1 : b.data < a.data ? -1 : 0));
  return {
    fonte: "cainiao",
    origem: texto(m.originCountry || m.originCountryName),
    destino: texto(m.destCountry || m.destCountryName),
    status: texto(m.status),
    statusTexto: texto(m.statusDesc),
    eventos,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const codigo = (new URL(req.url).searchParams.get("codigo") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (codigo.length < 8 || codigo.length > 40) return resposta({ ok: false, erro: "codigo_invalido" }, 400);
  try {
    const c = await cainiao(codigo);
    if (c && c.eventos.length) return resposta({ ok: true, codigo, ...c }, 200, 300);
    return resposta({ ok: true, codigo, fonte: "cainiao", eventos: [] }, 200, 120);
  } catch (_e) {
    return resposta({ ok: false, erro: "falha_consulta" }, 502);
  }
});
