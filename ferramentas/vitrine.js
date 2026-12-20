// Embute no topo do loja.js um resumo de produtos para os cards "Promoção" e "Venda relâmpago".
// Assim as fotos começam a carregar sem esperar o download do produtos.json (página mais rápida).
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const dados = JSON.parse(fs.readFileSync(path.join(raiz, 'busca/produtos.json'), 'utf8'));
const itens = (dados.itens || []).filter(p => p && p.ok && p.img && p.u && p.p).map(p => ({
  n: p.n, u: p.u, img: String(p.img).replace(/-(480|640|1024)-0\.(webp|jpg|jpeg|png)$/i, '-240-0.$2'),
  p: p.p, pc: p.pc, d: p.d, ok: 1
}));
const linha = '/*CVVIT*/window.__cvVitD=' + JSON.stringify({ itens }).replace(/</g, '\\u003c') + ';/*FIMCVVIT*/';
const arq = path.join(raiz, 'loja.js');
let js = fs.readFileSync(arq, 'utf8');
js = js.replace(/^\/\*CVVIT\*\/.*\/\*FIMCVVIT\*\/\n/, '');
fs.writeFileSync(arq, linha + '\n' + js);
console.log('vitrine embutida:', itens.length, 'produtos');
