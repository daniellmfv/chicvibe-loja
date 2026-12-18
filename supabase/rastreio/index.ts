// Função "rastreio" do Supabase (Edge Function) da Chic Vibe.
// Busca o rastreio no Cainiao (AliExpress) e, se não achar, na API oficial do 17TRACK
// (Correios, China Post e outras). Devolve em formato simples para a página da loja.
// A chave do 17TRACK fica guardada no Supabase como secret com o nome TRACK17_KEY (nunca no código).
// Proteção da cota do 17TRACK (200 únicos): só códigos no formato dos Correios internacionais,
// no máximo 3 códigos novos por visitante por dia e 25 no total por dia. Os códigos já cadastrados
// ficam na tabela rastreio_registros e não gastam cota de novo. Fora disso, a página usa o widget gratuito.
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

const API17 = "https://api.17track.net/track/v2.2/";

async function chama17(rota: string, corpo: unknown, chave: string) {
  const r = await fetch(API17 + rota, {
    method: "POST",
    headers: { "17token": chave, "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });
  if (!r.ok) return null;
  return await r.json().catch(() => null);
}

function nomeStatus(s: string) {
  const m: Record<string, string> = {
    NotFound: "", InfoReceived: "Postado", InTransit: "Em trânsito", Expired: "Expirado",
    AvailableForPickup: "Aguardando retirada", OutForDelivery: "Saiu para entrega",
    DeliveryFailure: "Tentativa de entrega", Delivered: "Entregue", Exception: "Atenção",
  };
  return m[s] ?? "";
}

function dados17(item: Record<string, any>) {
  const ti = item && item.track_info;
  if (!ti) return null;
  const eventos: { data: string; texto: string; detalhe: string; local: string }[] = [];
  const provs = (ti.tracking && Array.isArray(ti.tracking.providers)) ? ti.tracking.providers : [];
  for (const p of provs) {
    for (const e of (Array.isArray(p.events) ? p.events : [])) {
      const end = e.address || {};
      const local = texto(e.location) || [end.city, end.state].filter(Boolean).join(" / ");
      eventos.push({ data: texto(e.time_utc || e.time_iso), texto: texto(e.description), detalhe: "", local });
    }
  }
  const vistos = new Set<string>();
  const unicos = eventos.filter((e) => {
    const k = e.data + "|" + e.texto;
    if (!e.texto || vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
  unicos.sort((a, b) => (b.data > a.data ? 1 : b.data < a.data ? -1 : 0));
  const st = texto(ti.latest_status && ti.latest_status.status);
  const si = ti.shipping_info || {};
  return {
    fonte: "17track",
    origem: texto(si.shipper_address && si.shipper_address.country),
    destino: texto(si.recipient_address && si.recipient_address.country),
    status: st,
    statusTexto: nomeStatus(st),
    eventos: unicos,
  };
}

const LIM_IP = 3, LIM_DIA = 25;
const SB_URL = Deno.env.get("SUPABASE_URL") || "";
const SB_SRV = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

async function db(caminho: string, init: RequestInit = {}) {
  return await fetch(`${SB_URL}/rest/v1/${caminho}`, {
    ...init,
    headers: {
      apikey: SB_SRV,
      // chaves novas (sb_secret_...) vão só no apikey; as antigas (JWT) também no Authorization
      ...(SB_SRV.startsWith("eyJ") ? { Authorization: `Bearer ${SB_SRV}` } : {}),
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
}
async function jaRegistrado(codigo: string) {
  const r = await db(`rastreio_registros?codigo=eq.${encodeURIComponent(codigo)}&select=codigo`);
  if (!r.ok) throw new Error("tabela");
  const j = await r.json();
  return Array.isArray(j) && j.length > 0;
}
async function contar(filtro: string) {
  const r = await db(`rastreio_registros?${filtro}&select=codigo`, { headers: { Prefer: "count=exact", Range: "0-0" } });
  const cr = r.headers.get("content-range") || "*/0";
  return Number(cr.split("/")[1] || 0);
}
async function hashIP(ip: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("chicvibe:" + ip));
  return Array.from(new Uint8Array(d)).slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function track17(codigo: string, ip: string) {
  const chave = Deno.env.get("TRACK17_KEY");
  if (!chave || !SB_URL || !SB_SRV) return { widget: true, motivo: "sem_config" };
  const pega = async () => {
    const j = await chama17("gettrackinfo", [{ number: codigo }], chave);
    const ac = j && j.data && Array.isArray(j.data.accepted) ? j.data.accepted[0] : null;
    return ac ? dados17(ac) : null;
  };
  let registrado = false;
  try { registrado = await jaRegistrado(codigo); } catch (_e) { return { widget: true, motivo: "sem_tabela" }; }
  if (!registrado) {
    const desde = new Date(Date.now() - 864e5).toISOString();
    const quem = await hashIP(ip);
    const [porIP, total] = await Promise.all([
      contar(`ip=eq.${quem}&criado=gte.${encodeURIComponent(desde)}`),
      contar(`criado=gte.${encodeURIComponent(desde)}`),
    ]);
    if (porIP >= LIM_IP || total >= LIM_DIA) return { widget: true, motivo: "limite" };
    const reg = await chama17("register", [{ number: codigo }], chave);
    const ok = reg && reg.data && Array.isArray(reg.data.accepted) && reg.data.accepted.length > 0;
    const rej = reg && reg.data && Array.isArray(reg.data.rejected) ? reg.data.rejected[0] : null;
    const jaTinha = rej && rej.error && rej.error.code === -18019901;
    if (!ok && !jaTinha) return { widget: true, motivo: "cota" };
    await db("rastreio_registros", { method: "POST", headers: { Prefer: "resolution=ignore-duplicates" }, body: JSON.stringify({ codigo, ip: quem }) });
    await new Promise((r) => setTimeout(r, 3500));
  }
  const d = await pega();
  if (d && d.eventos.length) return d;
  return { fonte: "17track", pendente: true, eventos: [] };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const codigo = (new URL(req.url).searchParams.get("codigo") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (codigo.length < 8 || codigo.length > 40) return resposta({ ok: false, erro: "codigo_invalido" }, 400);
  try {
    const c = await cainiao(codigo).catch(() => null);
    if (c && c.eventos.length) return resposta({ ok: true, codigo, ...c }, 200, 300);
    // só códigos no formato dos Correios internacionais (ex.: CP558448785CN) podem usar a cota do 17TRACK
    if (!/^[A-Z]{2}\d{9}[A-Z]{2}$/.test(codigo)) return resposta({ ok: true, codigo, widget: true, eventos: [] });
    const ip = (req.headers.get("x-forwarded-for") || req.headers.get("cf-connecting-ip") || "").split(",")[0].trim();
    const t: Record<string, unknown> | null = await track17(codigo, ip).catch(() => ({ widget: true, motivo: "erro" }));
    const ev = t && Array.isArray(t.eventos) ? t.eventos : [];
    if (ev.length) return resposta({ ok: true, codigo, ...t }, 200, 300);
    if (t && t.pendente) return resposta({ ok: true, codigo, pendente: true, eventos: [] });
    return resposta({ ok: true, codigo, widget: true, motivo: t ? t.motivo : "", eventos: [] });
  } catch (_e) {
    return resposta({ ok: false, erro: "falha_consulta" }, 502);
  }
});
