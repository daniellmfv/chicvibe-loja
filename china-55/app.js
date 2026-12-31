/* China 55: modo aplicativo, só no celular. Entra depois de loja.js e usa as peças dela.
   O topo, o início e a busca ficam fora de #app, que o tema da Yampi redesenha ao abrir. */
(function () {
  var C = window.__c55api, d = document, h = d.documentElement;
  if (!C || window.__c55app) return;
  window.__c55app = 1;
  var ic = C.ic, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  function el(tag, id, html) { var e = d.createElement(tag); if (id) e.id = id; e.className = 'cc'; e.innerHTML = html || ''; return e; }
  var LUPA = '<svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4.5 4.5"/></svg>';
  var SACOLA = '<svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 4h2.300l2.300 11.200h10.900L20.500 7.200H5.500M8.700 18.300a1.300 1.300 0 100 2.600 1.300 1.300 0 000-2.600zM16.700 18.300a1.300 1.300 0 100 2.600 1.300 1.300 0 000-2.600z"/></svg>';
  var GRADE = '<svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><circle cx="16.750" cy="16.750" r="3.250"/></svg>';
  var ENVIA = '<svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.500M8 7l4-4 4 4M5 12v8.500h14V12"/></svg>';
  var casa = location.pathname === '/', prod = /\/p\/?$/.test(location.pathname);
  function toque() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { /* sem vibração */ } }

  function abreCarrinho() { toque(); var c = $('.mini-cart-holder .-align'); if (c) c.click(); }
  d.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.mobile-app-menu [data-page=carrinho]')) return;
    e.preventDefault(); abreCarrinho();
  });

  /* ---------- topo ---------- */
  function topo() {
    var e = el('div', 'cx-topo', (casa ? '<a class="x-logo" href="/" aria-label="China 55"><img class="l-claro" src="' + C.B + 'logo-sacola.webp" alt="China 55"><img class="l-cor" src="' + C.B + 'logo-sacola-cor.webp" alt=""></a>' : '<button class="x-b x-volta" type="button" aria-label="Voltar">' + ic('seta') + '</button>') +
      '<button class="x-busca" type="button">' + LUPA + '<span>O que você procura?</span></button>' +
      (prod ? '<button class="x-b x-envia" type="button" aria-label="Compartilhar">' + ENVIA + '</button>' : '') +
      (!prod ? '<button class="x-b x-todas" type="button" aria-label="Todas as categorias">' + GRADE + '</button>' : '<button class="x-b x-sacola" type="button" aria-label="Abrir o carrinho">' + SACOLA + '<i hidden></i></button>'));
    e.setAttribute('role', 'banner');
    d.body.appendChild(e);
    var v = $('.x-volta', e);
    if (v) v.addEventListener('click', function () {
      if (history.length > 1 && d.referrer.indexOf(location.origin) === 0) history.back(); else location.href = '/';
    });
    $('.x-busca', e).addEventListener('click', function () { location.hash = 'busca'; });
    var sc = $('.x-sacola', e), td = $('.x-todas', e);
    if (sc) sc.addEventListener('click', abreCarrinho);
    if (td) td.addEventListener('click', function () { toque(); if (h.classList.contains('cc-cats-on')) C.fecharTela(); else location.hash = 'categorias'; });
    var s = $('.x-envia', e);
    if (s) s.addEventListener('click', function () {
      var u = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: d.title, url: u }).catch(function () { /* o cliente fechou */ });
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { C.aviso('Link copiado'); }, function () { C.aviso('Não deu para copiar o link.'); });
    });
    var antes = 0, corre = false, lim = casa ? 48 : prod ? 260 : 8;
    function rola() {
      corre = false;
      var y = Math.max(0, scrollY);
      h.classList.toggle('x-rolou', y > lim);
      /* a barra de baixo sai quando o cliente desce e volta quando ele sobe */
      if (Math.abs(y - antes) > 12) { h.classList.toggle('x-desce', y > antes && y > 500 && y + innerHeight < d.body.scrollHeight - 160); antes = y; }
    }
    addEventListener('scroll', function () { if (!corre) { corre = true; requestAnimationFrame(rola); } }, { passive: true });
    rola();
  }
  function sacola() {
    var k = $('.mobile-app-menu [data-page=carrinho]'); if (k && !$('i', k)) k.insertAdjacentHTML('beforeend', '<i hidden></i>');
    var q = $('.mini-cart-holder .cart-quantity'), n = q ? parseInt(q.textContent, 10) || 0 : 0, t = n > 99 ? '99+' : String(n);
    $$('#cx-topo .x-sacola i, .mobile-app-menu [data-page=carrinho] i').forEach(function (i) {
      if (i.textContent !== t) { if (n) { i.classList.remove('x-pulo'); void i.offsetWidth; i.classList.add('x-pulo'); } i.textContent = t; }
      i.hidden = !n;
    });
  }

  /* ---------- cartões ---------- */
  function cartoes(l) {
    var f = d.createDocumentFragment();
    l.forEach(function (x, n) {
      var c = C.cartao(x, true), a = $('a', c); if (!a) return;
      c.className = 'x-card'; c.style.setProperty('--n', n % 6);
      if (x.k) { var k = d.createElement('small'); k.textContent = x.k; a.appendChild(k); }
      if (x.d) { var t = d.createElement('em'); t.textContent = '-' + x.d + '%'; a.appendChild(t); }
      f.appendChild(c);
    });
    return f;
  }
  var olho = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('x-ve'); olho.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function surge(r) { $$('.x-card:not(.x-ve),.x-sobe:not(.x-ve)', r).forEach(function (e) { if (olho) olho.observe(e); else e.classList.add('x-ve'); }); }

  /* ---------- início ---------- */
  var FEED = [['Mais vendidos', '/mais-vendidos'], ['Novidades', '/novidades'], ['Ofertas', '/ofertas'], ['Tudo', '/todos-os-produtos']], aba = 0;
  function abreAba(n, rolar) {
    aba = n;
    var q = $('#cx-feed'), g = $('.x-grade', q);
    $$('.x-abas button', q).forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); });
    if (rolar) { var y = q.getBoundingClientRect().top + scrollY - 60; if (scrollY > y) scrollTo(0, y); }
    g.innerHTML = '<div class="t-esp"></div><div class="t-esp"></div><div class="t-esp"></div><div class="t-esp"></div>';
    C.lerCategoria(FEED[n][1]).then(function (l) {
      if (aba !== n) return;
      g.innerHTML = '';
      if (!l.length) { g.innerHTML = '<div class="x-vz">' + C.icone('brilho') + '<b>Produtos chegando</b><p>Estamos escolhendo os primeiros achados. Volte em breve.</p><a href="' + C.WHATS + '" target="_blank" rel="noopener">Pedir um produto</a></div>'; return; }
      g.appendChild(cartoes(l)); C.pintaFav(); surge(g);
      if (l.length >= 24) g.insertAdjacentHTML('beforeend', '<a class="x-mais" href="' + FEED[n][1] + '">Ver mais</a>');
    }).catch(function () {
      if (aba === n) g.innerHTML = '<div class="x-vz"><b>Não deu para carregar</b><p>Confira a sua internet e tente de novo.</p><a href="' + FEED[n][1] + '">Abrir a lista</a></div>';
    });
  }
  function inicio() {
    if (!casa) return;
    var e = el('main', 'cx-ini', '<section class="x-capa"><div class="x-foto"></div>' +
      '<div class="x-tx"><h1>Achados<br><b>da China</b></h1><p>Qualidade, inovação e<br>preços <b>imperdíveis!</b></p><a href="/novidades">Ver novidades' + ic('seta') + '</a></div></section>' +
      '<div class="x-folha"><div class="x-aviso" hidden></div><nav class="x-cats" aria-label="Categorias">' + C.NA_FRENTE.map(function (c) { return '<a href="' + c[1] + '"><span>' + C.icone(c[3]) + '</span>' + c[0] + '</a>'; }).join('') + '</nav>' +
      '<div class="x-quad">' + [['Eletrônicos', 'eletronicos', 'quadro-fones', 'Tecnologia e<br>inovação no<br>seu dia a dia.'], ['Esportes', 'esportes', 'quadro-halteres', 'Mais energia<br>para o seu<br>treino.'], ['Pet shop', 'pet-shop'], ['Automotivo', 'automotivo']].map(function (b) { if (b[2]) return '<a class="x-novo" href="/' + b[1] + '"><img src="' + C.B + b[2] + '.webp" alt="" width="450" height="505" loading="lazy"><h2>' + b[0] + '</h2><p>' + b[3] + '</p><b>Confira a categoria<i>' + ic('seta') + '</i></b></a>'; return '<a href="/' + b[1] + '"><img src="' + C.B + 'quadro-' + b[1].replace('-shop', '') + '.webp" alt="" width="450" height="505" loading="lazy"><h2>' + b[0] + '</h2>' + ic('seta') + '</a>'; }).join('') + '</div>' +
      '<section id="cx-feed"><div class="x-abas" role="group" aria-label="Escolher a lista">' + FEED.map(function (f) { return '<button type="button">' + f[0] + '</button>'; }).join('') + '</div><div class="x-grade" aria-live="polite"></div></section></div>');
    d.body.insertBefore(e, d.body.firstChild);
    $$('.x-abas button', e).forEach(function (b, i) { b.addEventListener('click', function () { toque(); abreAba(i, true); }); });
    /* a foto da capa anda mais devagar que a página */
    var ft = $('.x-foto', e), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!calmo) addEventListener('scroll', function () { if (scrollY < 600) ft.style.transform = 'translate3d(0,' + scrollY * 0.28 + 'px,0)'; }, { passive: true });
    abreAba(0);
  }
  /* a frase da faixa vem da Yampi (Loja virtual > Temas > Cabeçalho), para nunca prometer algo diferente */
  function frases() {
    var a = $('#cx-ini .x-aviso'), f = $('.header-hightlightbar'); if (!a || !f || !a.hidden) return;
    var l = f.textContent.split('/').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 2);
    if (!l.length) return;
    l.forEach(function (x) { var s = d.createElement('span'); s.innerHTML = ic(/pix|desconto/i.test(x) ? 'etiqueta' : 'aviao'); s.appendChild(d.createTextNode(x)); a.appendChild(s); });
    a.hidden = false;
  }

  /* ---------- busca em tela cheia ---------- */
  var BUS = 'c55_buscas', espera;
  function plano(x) { return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  var guardado;
  function acervo() {
    if (!guardado) guardado = Promise.all(['/mais-vendidos', '/novidades', '/todos-os-produtos'].concat(C.ATALHOS.slice(0, 4).map(function (c) { return c[1]; })).map(function (u) { return C.lerCategoria(u).catch(function () { return []; }); })).then(function (ls) {
      var v = {}; return [].concat.apply([], ls).filter(function (x) { var k = x.u || x.n; if (v[k]) return false; v[k] = 1; return true; });
    });
    return guardado;
  }
  function busca() {
    var e = el('div', 'cx-busca', '<form action="/busca" role="search"><button class="x-b" type="button" aria-label="Fechar a busca">' + ic('seta') + '</button><input name="q" type="search" enterkeyhint="search" placeholder="O que você procura?" aria-label="Buscar na loja" autocomplete="off"><button class="x-ir">Buscar</button></form><div class="x-rol"><div class="x-rec"></div><h2>Categorias</h2><div class="x-chip">' +
      C.ATALHOS.slice(0, 7).map(function (c) { return '<a href="' + c[1] + '"><img src="' + C.B + 'icone-' + c[3] + '.webp" alt="" width="28" height="28">' + c[0] + '</a>'; }).join('') + '</div><div class="x-res" aria-live="polite"></div></div>');
    e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Buscar');
    d.body.appendChild(e);
    var i = $('input', e), res = $('.x-res', e);
    $('.x-b', e).addEventListener('click', C.fecharTela);
    $('form', e).addEventListener('submit', function (ev) {
      var q = i.value.trim(); if (!q) { ev.preventDefault(); i.focus(); return; }
      C.gravar(BUS, [q].concat(C.ler(BUS).filter(function (x) { return x !== q; })).slice(0, 8));
    });
    i.addEventListener('input', function () {
      clearTimeout(espera); var q = i.value.trim();
      e.classList.toggle('x-tem', q.length > 1);
      if (q.length < 2) { res.innerHTML = ''; return; }
      espera = setTimeout(function () {
        /* prévia com os produtos das listas da loja; a busca completa, com tudo, é a página da Yampi */
        res.innerHTML = '';
        var tudo = d.createElement('a'); tudo.className = 'x-todos'; tudo.href = '/busca?q=' + encodeURIComponent(q); tudo.innerHTML = LUPA + '<span></span>' + ic('seta'); $('span', tudo).textContent = 'Buscar “' + q + '” em toda a loja'; res.appendChild(tudo);
        acervo().then(function (l) {
          if (i.value.trim() !== q) return;
          var ps = plano(q).split(/\s+/);
          l = l.filter(function (x) { var n = plano(x.n); return ps.every(function (p) { return n.indexOf(p) >= 0; }); }).slice(0, 6);
          if (!l.length) return;
          var g = d.createElement('div'); g.className = 'x-grade'; g.appendChild(cartoes(l)); res.appendChild(g); C.pintaFav(); surge(g);
        });
      }, 220);
    });
    return e;
  }
  function recentes() {
    var r = $('#cx-busca .x-rec'), l = C.ler(BUS).filter(function (x) { return typeof x === 'string'; }); r.innerHTML = '';
    if (!l.length) return;
    r.innerHTML = '<h2>Buscas recentes<button type="button">Limpar</button></h2><div class="x-chip"></div>';
    l.forEach(function (x) { var a = d.createElement('a'); a.href = '/busca?q=' + encodeURIComponent(x); a.textContent = x; $('.x-chip', r).appendChild(a); });
    $('button', r).addEventListener('click', function () { C.gravar(BUS, []); recentes(); });
  }
  function rota() {
    var sim = location.hash === '#busca', e = $('#cx-busca');
    h.classList.toggle('x-busca-on', sim);
    if (!sim) return;
    e = e || busca(); recentes(); $('input', e).focus();
  }
  addEventListener('hashchange', rota);

  /* ---------- fim da página ---------- */
  function fim() {
    if ($('#cx-pe')) return;
    var a = '/atendimento/', l = function (i, t, u) { return '<a href="' + u + '"' + (/^http/.test(u) ? ' target="_blank" rel="noopener"' : '') + '>' + ic(i) + '<span>' + t + '</span></a>'; };
    d.body.appendChild(el('footer', 'cx-pe', '<div class="x-aj">' + l('fala', 'WhatsApp', C.WHATS) + l('caminhao', 'Rastrear', C.RASTREIO) + l('volta', 'Trocas', a + 'trocas-e-devolucoes') + l('ajuda', 'Dúvidas', a + 'faq') + '</div><p>' +
      [['Entrega', 'como-funciona-a-entrega'], ['Taxas e importação', 'taxas-e-importacao'], ['Garantia', 'garantia-china-55'], ['Nossa história', 'nossa-historia'], ['Contato', 'contato'], ['Privacidade', 'politica-de-privacidade'], ['Termos de uso', 'termos-de-uso'], ['Cookies', 'politica-de-cookies']].map(function (x) { return '<a href="' + a + x[1] + '">' + x[0] + '</a>'; }).join('') + '</p><img src="' + C.B + 'logo-sacola-cor.webp" alt="China 55" loading="lazy">'));
  }

  /* ---------- carrinho vazio: atalhos para as categorias ---------- */
  function carrinho() {
    var v = $('.side-cart-container .empty-cart'); if (!v || $('.x-cv', v)) return;
    var e = d.createElement('nav'); e.className = 'x-cv'; e.setAttribute('aria-label', 'Categorias');
    e.innerHTML = C.ATALHOS.slice(0, 4).map(function (c) { return '<a href="' + c[1] + '"><img src="' + C.B + 'icone-' + c[3] + '.webp" alt="" width="52" height="52">' + c[0] + '</a>'; }).join('');
    v.appendChild(e);
  }

  /* ---------- toque ---------- */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.mobile-app-menu .menu-item,.cc-fav,.b-por,.b-ja,.variant-button');
    if (t) toque();
    /* a foto do cartão cresce e vira a foto do produto */
    var a = e.target.closest && e.target.closest('a[href$="/p"]'), i = a && $('img', a);
    if (i && !e.defaultPrevented) { $$('[data-x-foto]').forEach(function (x) { x.style.viewTransitionName = ''; }); i.dataset.xFoto = 1; i.style.viewTransitionName = 'c55-foto'; }
  });
  /* voltar do produto não pode deixar o nome preso no cartão */
  addEventListener('pageshow', function () { $$('[data-x-foto]').forEach(function (x) { x.style.viewTransitionName = ''; delete x.dataset.xFoto; }); });
  /* busca a página seguinte assim que o dedo encosta no link */
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var sr = d.createElement('script'); sr.type = 'speculationrules';
    sr.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*\\?*' } }] }, eagerness: 'moderate' }] });
    d.head.appendChild(sr);
  }
  var m = $('meta[name=theme-color]') || d.head.appendChild(Object.assign(d.createElement('meta'), { name: 'theme-color' }));
  m.content = casa ? '#D50202' : '#ffffff';

  function tudo() { [sacola, frases, carrinho].forEach(function (f) { try { f(); } catch (e) { if (window.console) console.warn('China 55 app:', f.name, e); } }); }
  function comeca() {
    try { topo(); inicio(); fim(); rota(); tudo(); } finally { C.passo(); }
    var fila; new MutationObserver(function () { if (!fila) fila = setTimeout(function () { fila = 0; tudo(); }, 150); }).observe(d.body, { childList: true, subtree: true, characterData: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', comeca); else comeca();
})();
