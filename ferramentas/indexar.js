/* Gera busca/produtos.json e busca/vetores.json a partir do sitemap da loja.
   Roda no GitHub (Actions). Usa o mesmo modelo de imagem que o site (pasta modelo/). */
const fs = require('fs'), path = require('path');
const tf = require('@tensorflow/tfjs');
const sharp = require('sharp');

const LOJA = process.env.LOJA || 'https://chicvibebr.lojavirtualnuvem.com.br';
const RAIZ = path.join(__dirname, '..');
const SAIDA = path.join(RAIZ, 'busca');
const FOTOS_POR_PRODUTO = 3;
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; ChicVibeIndice/1.0)' };

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function baixar(url, tipo) {
  for (let t = 1; t <= 3; t++) {
    try {
      const r = await fetch(url, { headers: UA });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return tipo === 'buf' ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch (e) { if (t === 3) throw e; await sleep(1500 * t); }
  }
}
const desfazer = s => s.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const numero = s => s == null ? null : Number(String(s).replace(/[^\d,]/g, '').replace(',', '.')) || null;
const menor = u => u.replace(/-1024-1024\.(webp|jpg|jpeg|png)$/i, '-480-0.$1');

function carregarModelo() {
  const dir = path.join(RAIZ, 'modelo');
  const d = JSON.parse(fs.readFileSync(path.join(dir, 'model.json')));
  const specs = [], bufs = [];
  for (const g of d.weightsManifest) { specs.push(...g.weights); for (const p of g.paths) bufs.push(fs.readFileSync(path.join(dir, p))); }
  const b = Buffer.concat(bufs);
  return tf.loadGraphModel({ load: async () => ({ modelTopology: d.modelTopology, weightSpecs: specs, weightData: b.buffer.slice(b.byteOffset, b.byteOffset + b.length) }) });
}
/* mesma preparação do site: foto inteira em 224x224 com fundo branco, valores de -1 a 1 */
async function vetor(modelo, buf) {
  const { data } = await sharp(buf).rotate().flatten({ background: '#ffffff' })
    .resize(224, 224, { fit: 'contain', background: '#ffffff', kernel: 'linear' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const v = tf.tidy(() => {
    const x = tf.tensor3d(new Uint8Array(data), [224, 224, 3]).toFloat().div(127.5).sub(1).expandDims(0);
    return Array.from(modelo.execute(x).reshape([-1]).dataSync());
  });
  let m = 0; for (const a of v) m = Math.max(m, Math.abs(a));
  const q = Int8Array.from(v, a => Math.round(a / (m || 1) * 127));
  return Buffer.from(q.buffer).toString('base64');
}

(async () => {
  const sm = await baixar(LOJA + '/sitemap.xml');
  const urls = [];
  for (const bloco of sm.split('<url>').slice(1)) {
    const loc = (bloco.match(/<loc>([^<]+)<\/loc>/) || [])[1];
    if (!loc || !/\/produtos\/[^/]+\/?$/.test(loc)) continue;
    const imgs = [...bloco.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m => m[1].trim());
    urls.push({ loc: loc.trim(), imgs });
  }
  console.log('produtos no sitemap:', urls.length);
  /* o sitemap demora a mostrar produtos novos: completa com a lista de produtos da loja */
  let listaLida = false; /* a página de produtos abriu de verdade? */
  const vistos = new Set(urls.map(x => new URL(x.loc).pathname));
  for (let pg = 1; pg <= 30; pg++) {
    let html; try { html = await baixar(LOJA + '/produtos/' + (pg > 1 ? 'page/' + pg + '/' : '')); } catch (e) { break; }
    if (pg === 1) listaLida = /<\/html>/i.test(html);
    let novos = 0;
    for (const m of html.matchAll(/href="(?:https?:\/\/[^"\/]+)?(\/produtos\/[^"\/?#]+\/)/g)) {
      if (/^\/produtos\/page\//.test(m[1])) continue;
      if (!vistos.has(m[1])) { vistos.add(m[1]); urls.push({ loc: LOJA + m[1], imgs: [] }); novos++; }
    }
    if (!novos) break;
  }
  console.log('produtos no total:', urls.length);

  let antigo = {};
  try { const a = JSON.parse(fs.readFileSync(path.join(SAIDA, 'vetores.json'))); antigo = a.cache || {}; } catch (e) {}

  const modelo = await carregarModelo();
  const itens = [], vetores = [], cache = {};
  for (const { loc, imgs } of urls) {
    try {
      const html = await baixar(loc);
      const nome = desfazer((html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]*)"/) || [])[1] || '').trim();
      const mv = html.match(/data-variants="([^"]*)"/);
      const vs = mv ? JSON.parse(desfazer(mv[1])) : [];
      const v0 = vs.find(v => v.available) || vs[0] || {};
      const corpo = html.split('id="related-products"')[0].split('<footer')[0];
      const doSlider = [...new Set([...corpo.matchAll(/(?:https?:)?\/\/[^"' ]+\/products\/[^"' ]+?-1024-1024\.(?:webp|jpg|jpeg|png)/g)].map(m => m[0]))];
      const fotos = (imgs.length ? imgs : doSlider.length ? doSlider : [(html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]*)"/) || [])[1]]).filter(Boolean)
        .map(u => menor(u.replace(/^http:/, 'https:').replace(/^\/\//, 'https://')));
      if (!nome || !fotos.length || !vs.length) continue;
      const i = itens.length;
      itens.push({
        n: nome, u: new URL(loc).pathname, img: fotos[0],
        p: v0.price_short || null, pc: v0.has_promotional_price ? v0.compare_at_price_short : null,
        pix: v0.price_with_payment_discount_short || null,
        d: v0.discount_percentage_number || null, ok: vs.some(v => v.available) ? 1 : 0
      });
      for (const f of fotos.slice(0, FOTOS_POR_PRODUTO)) {
        try {
          let vt = antigo[f];
          if (!vt) {
            let buf; try { buf = await baixar(f, 'buf'); } catch (e) { buf = await baixar(f.replace(/-480-0\.(\w+)$/, '-1024-1024.$1'), 'buf'); }
            vt = await vetor(modelo, buf);
          }
          cache[f] = vt; vetores.push([i, vt]);
        } catch (e) { console.log('  foto falhou', f, e.message); }
      }
      console.log('ok', nome);
    } catch (e) { console.log('falhou', loc, e.message); }
    await sleep(300);
  }
  /* Loja sem nenhum produto publicado: grava a lista vazia, para o site não mostrar produtos apagados.
     Só vale se o sitemap e a página de produtos abriram; em qualquer falha de leitura, mantém o índice antigo. */
  const lojaVazia = !urls.length && listaLida && /<urlset[\s>]/.test(sm);
  if (!itens.length && !lojaVazia) throw new Error('nenhum produto lido — índice antigo mantido');
  fs.mkdirSync(SAIDA, { recursive: true });
  fs.writeFileSync(path.join(SAIDA, 'produtos.json'), JSON.stringify({ itens }));
  fs.writeFileSync(path.join(SAIDA, 'vetores.json'), JSON.stringify({ dim: 1280, v: vetores, cache }));
  console.log('pronto:', itens.length, 'produtos,', vetores.length, 'fotos');
})().catch(e => { console.error(e); process.exit(1); });
