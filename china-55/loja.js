/* China 55: visual da loja na Yampi (tema Stars).
   Quem decide se este arquivo entra na página é o script "China 55" da Yampi. */
(function () {
  if (window.__c55) return;
  window.__c55 = 1;
  var d = document, h = d.documentElement;
  var B = (d.currentScript && d.currentScript.src || 'https://daniellmfv.github.io/chicvibe-loja/china-55/loja.js').replace(/[^/]*$/, '');
  /* LOJA FECHADA até ter produtos, a pedido de DanieLL em 02/01/2027. PARA ABRIR: FECHADA = false.
     Quem abre a loja uma vez com ?ver=previa55 no endereço passa a ver tudo naquele aparelho; ?ver=nao volta a fechar. */
  var FECHADA = true, LIVRE = false;
  try {
    var ver = (location.search.match(/[?&]ver=([\w-]+)/) || [])[1];
    if (ver === 'previa55') localStorage.setItem('c55_ver', '1');
    if (ver === 'nao') localStorage.removeItem('c55_ver');
    LIVRE = localStorage.getItem('c55_ver') === '1';
  } catch (e) { }
  if (FECHADA && !LIVRE) {
    var ro = d.createElement('meta'), et = d.createElement('style');
    ro.name = 'robots'; ro.content = 'noindex'; d.head.appendChild(ro);
    et.textContent = 'html.c55-breve,html.c55-breve body{margin:0;height:100%;background:#D50202!important;overflow:hidden!important}html.c55-breve body>*:not(#c55-breve){display:none!important}' +
      'html.c55-breve body,html.c55-breve #c55-breve,html.c55-breve #c55-breve *{visibility:visible!important}' +
      '#c55-breve{position:fixed;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:32px 24px;text-align:center;color:#fff;background:#D50202;font-family:Onest,system-ui,sans-serif;box-sizing:border-box}' +
      '#c55-breve img{width:min(250px,64vw);height:auto}#c55-breve h1{margin:14px 0 0;font-size:clamp(34px,6vw,58px);line-height:1.05;font-weight:800;letter-spacing:-.03em;color:#fff}' +
      '#c55-breve p{margin:0;max-width:30em;font-size:clamp(16px,2vw,19px);line-height:1.5;color:#fff}#c55-breve i{display:block;width:72px;height:4px;border-radius:4px;background:linear-gradient(90deg,#FFC928 62%,#0B8A47 62%)}' +
      '#c55-breve a{display:inline-block;margin-top:8px;padding:15px 28px;border-radius:99px;background:#fff;color:#C40202;font-weight:700;font-size:16px;text-decoration:none}';
    d.head.appendChild(et);
    (function tampa() {
      if (!d.body) return setTimeout(tampa, 10);
      var e = d.createElement('main'); e.id = 'c55-breve';
      e.innerHTML = '<img src="' + B + 'logo-sacola-2.webp" alt="China 55"><h1>Em breve</h1><i></i><p>Estamos escolhendo os primeiros produtos da loja. Acompanhe no Instagram para saber quando abrir.</p><a href="https://www.instagram.com/china55.br/" target="_blank" rel="noopener">Seguir @china55.br</a>';
      d.body.appendChild(e); h.classList.add('c55-breve', 'c55-ok', 'c55-pronto'); d.title = 'China 55 | Em breve';
      /* o tema da Yampi redesenha a página ao abrir: se a tampa sair, volta */
      new MutationObserver(function () { if (!d.body.contains(e)) d.body.appendChild(e); }).observe(d.body, { childList: true });
    })();
    return;
  }
  /* a foto do topo da página inicial começa a baixar já, sem esperar a página ser montada */
  if (location.pathname === '/') { var pre = d.createElement('link'); pre.rel = 'preload'; pre.as = 'image'; pre.href = B + (innerWidth <= 768 ? 'topo-cel-2.webp' : 'banner-china-pc-2.webp'); pre.setAttribute('fetchpriority', 'high'); d.head.appendChild(pre); }
  /* ATENDIMENTO DA CHINA 55. O número (86) antigo é só da Chic Vibe desde 01/01/2027.
     Quando o chip novo chegar, escrever só aqui, ex.: FONE = '(86) 90000-0000'; todos os botões voltam ao WhatsApp. */
  var FONE = '', WHATS = FONE ? 'https://wa.me/55' + FONE.replace(/\D/g, '') : '',
    INSTA = 'https://www.instagram.com/china55.br/', FALA = WHATS || '/atendimento/contato',
    ALVO = WHATS ? ' target="_blank" rel="noopener"' : '', FALAR = WHATS ? 'Falar no WhatsApp' : 'Falar com a gente';
  var EMAIL = 'contato@china55.com.br', /* encaminha para o Gmail das lojas pelo ImprovMX */ RASTREIO = 'https://get.rastreio.net/';
  var CONTA = 'https://chic-vibe.pay.yampi.com.br/minha-conta';
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var foto = function (n) { return '<img src="' + B + n + '.webp" alt="">'; };
  function novo(tag, id, html) { var e = d.createElement(tag); if (id) e.id = id; e.className = 'cc'; e.innerHTML = html; return e; }

  var P = {
    menu: 'M4 7h16M4 12h16M4 17h10', x: 'M6 6l12 12M18 6L6 18', seta: 'M9 5l7 7-7 7', casa: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
    estrela: 'M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.7-5 2.7 1.1-5.500L4 9.7 9.6 9z', novo: 'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3',
    etiqueta: 'M4 4h8l8 8-8 8-8-8zM8.5 8.500h.01', grade: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    caminhao: 'M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19.500a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.600zM17.5 19.500a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.600z',
    fala: 'M20.5 11.500a8 8 0 01-11.8 7L4 20l1.4-4.400A8 8 0 1120.5 11.500z', carta: 'M3.5 6h17v12h-17zM4 7l8 6 8-6', relogio: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.5 2',
    ajuda: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.500a2.5 2.5 0 113.6 2.200c-.8.4-1.1.9-1.1 1.800M12 16.800h.01', volta: 'M4 9h11a5 5 0 010 10H8M4 9l4-4M4 9l4 4',
    coracao: 'M12 20C7 16.500 3.5 13 3.5 9A4.5 4.500 0 0112 7a4.5 4.500 0 018.5 2c0 4-3.5 7.500-8.5 11z', conta: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7', cartao: 'M3 6h18v13H3zM3 10h18M7 15h4', caixa: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', certo: 'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6',
    carrinho: 'M3 4h2.500l2 11h10.500l2-8H6.500M9 20h.01M17 20h.01M13.500 8.500v4M11.500 10.500h4', escudo: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4', aviao: 'M21 4L3 11l6 3 3 6zM9 14l5-5'
  };
  var ic = function (n, c) { return '<svg class="c-ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; };

  // Ícones em 3D próprios (cenas em china-55/icones-3d, na pasta do projeto). O balanço é pequeno e pausado, por isso segue também em aparelhos com animações reduzidas (pedido de DanieLL em 28/12).
  // A página abre com o primeiro quadro parado (4 KB); o movimento (75 KB cada) entra depois que tudo carregou.
  var livre = false;
  function icone(n) {
    return '<img src="' + B + 'icone-' + n + (livre ? '-mexe' : '-0') + '.webp"' + (livre ? '' : ' data-mexe="' + n + '"') + ' alt="" width="192" height="192">';
  }
  function solta() {
    livre = true;
    var vistos = {};
    $$('img[data-mexe]').forEach(function (i) { vistos[i.dataset.mexe] = 1; });
    Object.keys(vistos).forEach(function (n) {
      var m = new Image();
      m.onload = function () { $$('img[data-mexe="' + n + '"]').forEach(function (i) { i.removeAttribute('data-mexe'); i.src = m.src; }); };
      m.src = B + 'icone-' + n + '-mexe.webp';
    });
  }
  function depois() { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(solta, { timeout: 3000 }); else solta(); }, 1200); }
  if (d.readyState === 'complete') depois(); else addEventListener('load', depois);
  var CATS = [['Eletrônicos', '/eletronicos', 'foto-eletronicos', 'fone'], ['Esportes', '/esportes', 'foto-esportes', 'halter'], ['Pet shop', '/pet-shop', 'foto-pet', 'pata'], ['Automotivo', '/automotivo', 'foto-automotivo', 'carro']];
  var ATALHOS = CATS.concat([['Novidades', '/novidades', 'foto-novidades', 'brilho'], ['Mais vendidos', '/mais-vendidos', 'foto-vendidos', 'taca'], ['Ofertas', '/ofertas', 'foto-ofertas', 'etiqueta'], ['Ver tudo', '/todos-os-produtos', 'foto-tudo', 'blocos']]);
  /* ícones da página inicial: Mais vendidos e Novidades na frente (as outras telas seguem ATALHOS) */
  var NA_FRENTE = [ATALHOS[5], ATALHOS[4]].concat(ATALHOS.filter(function (c, i) { return i !== 4 && i !== 5; }));
  var QUADROS = [['Eletrônicos', 'Tecnologia e inovação no seu dia a dia.', 'Confira a categoria', '/eletronicos', 'card-fones-2'], ['Esportes', 'Mais energia para o seu treino.', 'Ver esportes', '/esportes', 'card-esportes'],
    ['Hora de brincar', 'Pet shop', 'Ver pet', '/pet-shop', 'card-pet'], ['Carro em ordem', 'Automotivo', 'Ver automotivo', '/automotivo', 'card-auto']];
  /* endereço da categoria: título, frase e foto */
  var FAIXAS = {
    'eletronicos': ['Eletrônicos pequenos', 'Acessórios que resolvem o dia a dia.', 'foto-eletronicos', ''],
    'esportes': ['Esportes e lazer', 'Para treinar em casa, na rua ou na academia.', 'foto-esportes', ''],
    'pet-shop': ['Pet shop', 'Brinquedos e cuidados para cães e gatos.', 'foto-pet', ''],
    'automotivo': ['Automotivo', 'Organização e praticidade para o seu carro.', 'foto-automotivo', ''],
    'novidades': ['Novidades', 'O que acabou de chegar na loja.', 'foto-novidades', ''],
    'mais-vendidos': ['Mais vendidos', 'Os produtos que mais saem.', 'foto-vendidos', ''],
    'ofertas': ['Ofertas', 'Preços menores por tempo limitado.', 'foto-ofertas', ''],
    'ofertas-da-semana': ['Ofertas da semana', 'Uma seleção com preço menor.', 'foto-ofertas', ''],
    'todos-os-produtos': ['Todos os produtos', 'A loja inteira em um só lugar.', 'foto-tudo', '']
  };
  var ARTE = { 'foto-eletronicos': 'card-fones-2.webp', 'foto-esportes': 'card-esportes.webp', 'foto-pet': 'card-pet.webp', 'foto-automotivo': 'card-auto.webp', 'foto-novidades': 'icone-brilho.webp', 'foto-vendidos': 'icone-taca.webp', 'foto-ofertas': 'icone-etiqueta.webp', 'foto-tudo': 'icone-blocos.webp' };
  FAIXAS.ofertas[1] = 'Uma seleção com preço menor.';
  var AJUDA = {
    'contato': ['Fale com a gente', 'Escolha o jeito mais fácil para você.', ''], 'rastrear-pedido': ['Rastrear pedido', 'Veja onde está a sua encomenda.', 'f-verde'],
    'faq': ['Perguntas frequentes', 'As dúvidas mais comuns, respondidas.', 'f-amarelo'], 'como-funciona-a-entrega': ['Como funciona a entrega', 'Da China até a sua casa.', 'f-verde'],
    'trocas-e-devolucoes': ['Trocas e devoluções', 'Mudou de ideia ou veio com problema? Veja o que fazer.', 'f-rosa'], 'taxas-e-importacao': ['Taxas e importação', 'O que pode ser cobrado na chegada ao Brasil.', 'f-amarelo'], 'nossa-historia': ['Nossa história', 'O que o nome China 55 quer dizer.', ''],
    'compra-segura': ['Compra segura', 'Como cuidamos do seu pagamento e dos seus dados.', ''], 'garantia-china-55': ['Garantia China 55', 'Os prazos e como pedir.', ''], 'politica-de-privacidade': ['Política de privacidade', 'Quais dados usamos e quais são os seus direitos.', ''],
    'termos-de-uso': ['Termos de uso', 'As regras para navegar e comprar aqui.', ''], 'politica-de-cookies': ['Política de cookies', 'O que o site guarda no seu navegador.', '']
  };
  /* o essencial de cada página, em três quadros. Se o texto mudar na Yampi (Páginas informativas), conferir aqui também */
  var RESUMO = {
    'como-funciona-a-entrega': [['relogio', '15 a 30 dias úteis', 'Prazo estimado'], ['caminhao', 'Frete grátis', 'Para todo o Brasil'], ['caixa', 'Com rastreio', 'Você recebe o código']],
    'compra-segura': [['cartao', 'Pagamento protegido', 'No ambiente da Yampi'], ['escudo', 'Cartão não guardado', 'Não vemos o número'], ['conta', 'Conta sem senha', 'Código no seu e-mail']],
    'garantia-china-55': [['escudo', '90 dias', 'Produtos duráveis'], ['escudo', '30 dias', 'Não duráveis'], ['fala', 'Fale com a gente', 'Com fotos ou vídeo']],
    'nossa-historia': [['etiqueta', 'Achados da China', 'Para o dia a dia'], ['aviao', 'Direto para você', 'Do fornecedor à sua casa'], ['certo', 'Tudo às claras', 'Prazo e imposto avisados']],
    'taxas-e-importacao': [['etiqueta', 'Pode haver imposto', 'Fora do preço da loja'], ['conta', 'Paga quem recebe', 'Na chegada ao Brasil'], ['escudo', 'Só no site oficial', 'Nunca por mensagem']],
    'trocas-e-devolucoes': [['volta', '7 dias', 'Para desistir'], ['escudo', '90 ou 30 dias', 'Se vier com defeito'], ['certo', 'Sem custo', 'Para devolver']]
  };
  var ORDEM = ['como-funciona-a-entrega', 'rastrear-pedido', 'trocas-e-devolucoes', 'garantia-china-55', 'taxas-e-importacao', 'faq', 'contato', 'compra-segura', 'nossa-historia', 'politica-de-privacidade', 'termos-de-uso', 'politica-de-cookies'];

  var CHINA = '<svg class="cc-band" viewBox="0 0 30 20" aria-hidden="true"><path fill="#EE1C25" d="M0 0h30v20H0z"/><path fill="#FFDE00" d="M5.00 2.00L5.67 4.07L7.85 4.07L6.09 5.35L6.76 7.43L5.00 6.15L3.24 7.43L3.91 5.35L2.15 4.07L4.33 4.07zM9.14 2.51L9.62 1.97L9.25 1.34L9.91 1.63L10.39 1.08L10.33 1.80L11.00 2.09L10.29 2.25L10.22 2.97L9.85 2.35zM11.01 4.14L11.66 3.82L11.56 3.10L12.07 3.62L12.72 3.30L12.38 3.95L12.88 4.47L12.17 4.34L11.83 4.99L11.73 4.27zM11.04 6.73L11.76 6.70L11.96 6.00L12.21 6.68L12.94 6.66L12.37 7.10L12.62 7.79L12.01 7.38L11.44 7.83L11.64 7.13zM9.22 8.38L9.90 8.63L10.35 8.06L10.32 8.79L11.00 9.05L10.30 9.24L10.26 9.96L9.87 9.36L9.16 9.55L9.62 8.98z"/></svg>';
  var BRASIL = '<svg class="cc-band" viewBox="0 0 30 20" aria-hidden="true"><path fill="#009739" d="M0 0h30v20H0z"/><path fill="#FEDD00" d="M15 1.8L27.4 10 15 18.200 2.600 10z"/><circle cx="15" cy="10" r="4.900" fill="#012169"/><path fill="none" stroke="#fff" stroke-width="1" d="M10.400 8.700q5.200-.7 9.300 2.900"/></svg>';
  /* China e Brasil: bandeiras com o avião no meio, e a faixa com as duas paisagens */
  var DUO = '<span class="c-duo" role="img" aria-label="Da China para o Brasil">' + CHINA + '<i></i>' + ic('aviao') + '<i></i>' + BRASIL + '</span>';
  var PONTE = '<section class="c-ponte" aria-label="Da China para o Brasil"><img src="' + B + 'terra-china.svg" alt="" loading="lazy"><div>' + DUO + '<h2>Da China <b>para o Brasil</b></h2><p>Achados de lá, com entrega em todo o Brasil e código de rastreio.</p></div><img src="' + B + 'terra-brasil.svg" alt="" loading="lazy"></section>';

  /* ---------- peças fixas ---------- */
  function inicio() {
    var topo = $('#section-header');
    if (!topo || !d.body.classList.contains('home') || $('#c55-inicio') || h.classList.contains('app')) return;
    var e = d.createElement('div');
    e.id = 'c55-inicio';
    e.innerHTML = '<div class="c-hero"><div>' + DUO + '<h1>Achados <b>da&nbsp;China</b></h1><p>Qualidade, inovação e preços <b>imperdíveis!</b></p><a href="/novidades">Ver novidades</a></div></div>' +
      '<div class="c-w"><div class="c-cats">' + NA_FRENTE.map(function (c) { return '<a href="' + c[1] + '"><span>' + icone(c[3]) + '</span>' + c[0] + '</a>'; }).join('') + '</div>' +
      '<div class="c-bento">' + QUADROS.map(function (b, i) { return '<a class="c-b' + (i + 1) + '" href="' + b[3] + '">' + foto(b[4]) + '<h2>' + b[0] + '</h2><p>' + b[1] + '</p><b>' + b[2] + '<i>' + ic('seta') + '</i>' + '</b></a>'; }).join('') + '</div>' + PONTE + '</div>';
    topo.parentNode.insertBefore(e, topo.nextSibling);
  }

  function linha(icone, texto, href, extra) {
    return '<li><a href="' + href + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + ic(icone) + '<span>' + texto + (extra ? '<small>' + extra + '</small>' : '') + '</span>' + ic('seta', 'c-seta') + '</a></li>';
  }
  var antes;
  function abrir(sim) {
    if (sim) { antes = d.activeElement; $$('#cc-menu img[data-src]').forEach(function (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }
    h.classList.toggle('cc-aberto', sim);
    $('#cc-menu').setAttribute('aria-hidden', String(!sim));
    if (sim) $('#cc-menu').focus(); else if (antes && antes.focus) antes.focus();
  }
  function menu() {
    if ($('#cc-menu')) return;
    var f = novo('div', 'cc-fundo', ''), m = novo('nav', 'cc-menu',
      '<header>' + foto('logo-sacola-2') + '<button class="c-x" aria-label="Fechar menu">' + ic('x') + '</button><p>Olá! Boas compras<small>Seus pedidos e favoritos em um só lugar</small></p>' +
      '<div class="c-bt"><a href="#conta">Minha conta</a><a href="#favoritos">Favoritos</a></div></header>' +
      '<h3>Categorias</h3><div class="c-g">' + CATS.map(function (c) { return '<a href="' + c[1] + '">' + c[0] + '<img data-src="' + B + c[2] + '.webp" alt=""></a>'; }).join('') + '</div>' +
      '<ul>' + linha('novo', 'Novidades', '/novidades') + linha('estrela', 'Mais vendidos', '/mais-vendidos') + linha('etiqueta', 'Ofertas', '/ofertas') + linha('grade', 'Todos os produtos', '/todos-os-produtos') + '</ul>' +
      '<div class="c-sep"></div><h3>Atendimento</h3><ul>' + linha('fala', WHATS ? 'WhatsApp' : 'Fale com a gente', FALA, FONE) + linha('caminhao', 'Rastrear pedido', RASTREIO) +
      linha('ajuda', 'Perguntas frequentes', '/atendimento/faq') + linha('volta', 'Trocas e devoluções', '/atendimento/trocas-e-devolucoes') + '</ul>');
    m.setAttribute('aria-label', 'Menu da loja'); m.setAttribute('aria-hidden', 'true'); m.tabIndex = -1;
    d.body.appendChild(f); d.body.appendChild(m);
    f.addEventListener('click', function () { abrir(false); });
    $('.c-x', m).addEventListener('click', function () { abrir(false); });
  }
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && h.classList.contains('cc-aberto')) abrir(false); });
  /* o botão do tema abria o menu antigo: aqui ele abre o novo */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.header .menu-trigger-holder, #cc-nav button');
    if (!t || !$('#cc-menu')) return;
    e.preventDefault(); e.stopPropagation(); abrir(true);
  }, true);

  /* Categorias, na barra de baixo, abre a tela própria; tocar de novo fecha */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.mobile-app-menu .menu-item, .mobile-app-menu a');
    if (!t) return;
    var cat = !!e.target.closest('[data-page="categorias"]'), on = h.classList.contains('cc-cats-on');
    if (cat) { e.preventDefault(); e.stopPropagation(); if (on) fecharTela(); else location.hash = 'categorias'; }
    else if (on && /^\/?$/.test(location.pathname) && e.target.closest('[data-page="inicio"], [data-page="home"]')) { e.preventDefault(); e.stopPropagation(); fecharTela(); }
  }, true);

  function barraTopo() {
    var hd = $('#section-header .header');
    if (!hd) return;
    if (!$('#cc-nav')) hd.parentNode.insertBefore(novo('div', 'cc-nav', '<div><button type="button">' + ic('menu') + 'Categorias</button>' +
      CATS.map(function (c) { return '<a href="' + c[1] + '">' + c[0] + '</a>'; }).join('') + '<a href="/novidades">Novidades</a><a href="/mais-vendidos">Mais vendidos</a><a class="c-of" href="/ofertas">' + ic('etiqueta') + 'Ofertas</a>' +
      '<a class="c-fim" href="' + RASTREIO + '" target="_blank" rel="noopener">' + ic('caminhao') + 'Rastrear pedido</a></div>'), hd.nextSibling);
    var b = $('.header .search-bar input');
    if (b && b.placeholder !== 'O que você procura?') b.placeholder = 'O que você procura?';
  }

  function selos() {
    var r = $('.footer');
    if (!r || $('#cc-selos')) return;
    var s = [['aviao', 'Da China ao Brasil', 'Envio para todo o país'], ['caminhao', 'Pedido com rastreio', 'Acompanhe cada etapa'], ['volta', '7 dias para desistir', 'Contados do recebimento'], ['fala', 'Fale com a gente', WHATS ? 'Atendimento por WhatsApp' : 'De segunda a sábado']];
    r.parentNode.insertBefore(novo('div', 'cc-selos', '<div>' + s.map(function (x) { return '<p>' + ic(x[0]) + '<span><b>' + x[1] + '</b>' + x[2] + '</span></p>'; }).join('') + '</div>'), r);
  }

  /* rodapé do computador; no celular segue o da Yampi, que abre e fecha cada lista */
  function rodape() {
    var r = $('.footer .holder-footer');
    if (!r || $('#cc-pe')) return;
    var aj = '/atendimento/';
    function lista(t, l) {
      return '<nav aria-label="' + t + '"><h3>' + t + '</h3>' + l.map(function (x) {
        return '<a href="' + x[1] + '"' + (/^http/.test(x[1]) ? ' target="_blank" rel="noopener"' : '') + '>' + x[0] + '</a>';
      }).join('') + '</nav>';
    }
    var pg = $$('.holder-cards img', r).map(function (i) { return '<img src="' + (i.dataset.src || i.src) + '" alt="' + i.alt + '" width="46" height="32">'; }).join('');
    r.parentNode.insertBefore(novo('div', 'cc-pe', '<div class="p-cima"><div class="p-marca"><img src="' + B + 'logo-sacola-2.webp" alt="China 55"><p>Achados da China, com envio para todo o Brasil.</p>' +
      '<a class="p-zap" href="' + FALA + '"' + ALVO + '>' + ic('fala') + '<span>' + FALAR + '<small>' + (FONE || 'Veja os canais e o horário') + '</small></span></a>' + (EMAIL ? '<a class="p-mail" href="mailto:' + EMAIL + '">' + ic('carta') + EMAIL + '</a>' : '') + '</div>' +
      lista('Comprar', CATS.map(function (c) { return [c[0], c[1]]; }).concat([['Novidades', '/novidades'], ['Mais vendidos', '/mais-vendidos'], ['Ofertas', '/ofertas']])) +
      lista('Ajuda', [['Rastrear pedido', RASTREIO], ['Como funciona a entrega', aj + 'como-funciona-a-entrega'], ['Trocas e devoluções', aj + 'trocas-e-devolucoes'], ['Taxas e importação', aj + 'taxas-e-importacao'], ['Perguntas frequentes', aj + 'faq'], ['Contato', aj + 'contato']]) +
      lista('China 55', [['Nossa história', aj + 'nossa-historia'], ['Compra segura', aj + 'compra-segura'], ['Garantia', aj + 'garantia-china-55'], ['Minha conta', '#conta'], ['Favoritos', '#favoritos']]) + '</div>' +
      (pg ? '<div class="p-pagar"><span>Formas de pagamento</span><div>' + pg + '</div></div>' : '') +
      '<div class="p-fim"><span>China 55 ' + DUO + '</span><a href="' + aj + 'politica-de-privacidade">Privacidade</a><a href="' + aj + 'termos-de-uso">Termos de uso</a><a href="' + aj + 'politica-de-cookies">Cookies</a></div>' +
      '<div class="p-nome" aria-hidden="true">China 55</div>'), r);
  }

  /* ---------- categorias, busca e ajuda ---------- */
  function faixa(alvo, f) {
    if (!alvo || $('#cc-faixa')) return;
    var e = novo('div', 'cc-faixa', '<div><h1></h1>' + (f[1] ? '<p></p>' : '') + '</div>' + '<img src="' + B + (ARTE[f[2]] || 'terra-brasil.svg') + '" alt="">');
    e.classList.add(f[2] ? 'f-arte' : 'f-terra');
    $('h1', e).textContent = f[0]; if (f[1]) $('p', e).textContent = f[1];
    alvo.parentNode.insertBefore(e, alvo);
    h.classList.add('cc-faixa-on');
  }
  function categoria() {
    var c = $('.category-content'); if (!c) return;
    var sl = location.pathname.split('/').filter(Boolean)[0] || '', t = $('.category-content h1.theme-title'), f = FAIXAS[sl];
    if (!f) {
      if (!t || !t.textContent.trim()) return;
      var n = t.textContent.trim();
      f = [n === n.toUpperCase() ? n.charAt(0) + n.slice(1).toLowerCase() : n, '', 'foto-tudo', ''];
    }
    var fl = $('.flex-holder', c);
    if (fl && !$('#cc-faixa')) { var w = novo('div', '', ''); w.className = 'container'; fl.parentNode.insertBefore(w, fl); var m = d.createElement('i'); w.appendChild(m); faixa(m, f); m.remove(); }
    var vz = $('.holder-results .alert', c), meu = $('#cc-vazio');
    var vazio = vz && /Nenhum produto/i.test(vz.textContent);
    if (vazio && !meu) {
      vz.parentNode.insertBefore(novo('div', 'cc-vazio', DUO + '<h2>Produtos chegando</h2><p>Ainda não há itens aqui. Enquanto isso, veja o que já está na loja.</p><a href="/todos-os-produtos">Ver todos os produtos</a><a href="' + FALA + '"' + ALVO + '>Pedir um produto</a>'), vz);
      if (/^busca/.test(sl)) { $('#cc-vazio h2').textContent = 'Nada encontrado'; $('#cc-vazio p').textContent = 'Tente uma palavra mais curta ou veja a loja inteira.'; }
    } else if (!vazio && meu) meu.remove();
  }
  function ajuda() {
    var s = $('.section-pages'), c = $('.section-pages .content'); if (!c) return;
    var sl = location.pathname.split('/').filter(Boolean).pop(), a = AJUDA[sl], t = $('.section-pages .content>.theme-title');
    if (!a) a = [t ? t.textContent.trim() : 'Atendimento', '', ''];
    faixa(s, [a[0], a[1], '', a[2]]);
    if (s.dataset.cc) return;
    s.dataset.cc = 1;
    var fx = $('#cc-faixa'); if (fx) { var w = d.createElement('div'); w.className = 'container'; fx.parentNode.insertBefore(w, fx); w.appendChild(fx); }
    $$('a[href*="/atendimento/"]', s).forEach(function (l) {
      if (c.contains(l)) return;
      var u = l.closest('ul') || l.parentNode; u.classList.add('cc-lado');
      if (l.pathname === location.pathname) l.classList.add('cc-aqui');
    });
    var lado = $('.cc-lado', s);
    if (lado) ORDEM.forEach(function (x) { var l = $('a[href$="/' + x + '"]', lado), li = l && (l.closest('li') || l); if (li && li.parentNode === lado) lado.appendChild(li); });
    var ed = $('.editor-theme', c); if (!ed) return;
    trocaNome(s);
    if (RESUMO[sl]) ed.insertAdjacentHTML('beforebegin', '<ul class="cc-res">' + RESUMO[sl].map(function (x) { return '<li>' + ic(x[0]) + '<b>' + x[1] + '</b><small>' + x[2] + '</small></li>'; }).join('') + '</ul>');
    if (sl !== 'contato') ed.insertAdjacentHTML('afterend', '<div class="cc-mais"><span><b>Ainda com dúvida?</b>Segunda a sexta, das 9h às 18h. Sábado, das 9h às 12h.</span><a href="' + FALA + '"' + ALVO + '>' + ic('fala') + FALAR + '</a></div>');
    if (sl === 'contato') {
      ed.innerHTML = '<div id="cc-cont" class="cc">' + (WHATS ? '<a href="' + WHATS + '" target="_blank" rel="noopener"><i>' + ic('fala') + '</i><span><b>WhatsApp</b>' + FONE + '</span></a>' : '') +
        (EMAIL ? '<a href="mailto:' + EMAIL + '"><i>' + ic('carta') + '</i><span><b>E-mail</b>' + EMAIL + '</span></a>' : '') +
        '<a href="' + INSTA + '" target="_blank" rel="noopener"><i>' + ic('fala') + '</i><span><b>Instagram</b>Mande mensagem para @china55.br</span></a>' +
        '<a href="' + RASTREIO + '" target="_blank" rel="noopener"><i>' + ic('caminhao') + '</i><span><b>Rastrear pedido</b>Veja onde está a encomenda</span></a>' +
        '<div><i>' + ic('relogio') + '</i><span><b>Horário</b>Segunda a sexta, das 9h às 18h. Sábado, das 9h às 12h.</span></div></div>' +
        '<div><h2>Para agilizar o seu atendimento</h2><p>Informe o número do pedido e o nome usado na compra. Se o produto tiver problema, mande fotos ou um vídeo curto.</p><p>Respondemos em até 1 dia útil.</p></div>';
    }
    if (sl === 'rastrear-pedido') ed.insertAdjacentHTML('afterbegin', '<a class="cc-cta" href="' + RASTREIO + '" target="_blank" rel="noopener">' + ic('caminhao') + 'Rastrear agora</a>');
    if (sl === 'faq') {
      /* o texto da Yampi vem com títulos dentro de listas: junta tudo em ordem e separa por pergunta */
      var cx = d.createElement('div'), g = null, peso = function (n) { return n.textContent.replace(/\s/g, '').length; };
      (function anda(pai, lista) {
        [].slice.call(pai.childNodes).forEach(function (n) {
          var el = n.nodeType === 1;
          if (!el && !(n.nodeType === 3 && n.data.trim())) return;
          if (el && /^H[1-4]$/.test(n.tagName)) {
            g = d.createElement('details'); g.innerHTML = '<summary><span></span>' + ic('seta') + '</summary><div></div>';
            $('span', g).textContent = n.textContent.trim(); cx.appendChild(g); return;
          }
          if (el && $('h1,h2,h3,h4', n)) { anda(n, /^[OU]L$/.test(n.tagName) ? n.tagName : lista); return; }
          var dst = g ? g.lastChild : cx;
          if (el && n.tagName === 'LI') { var u = dst.lastElementChild; if (!u || u.tagName !== lista || !u.dataset.cc) { u = d.createElement(lista || 'UL'); u.dataset.cc = 1; dst.appendChild(u); } dst = u; }
          dst.appendChild(n.cloneNode(true));
        });
      })(ed, 'UL');
      if (g && peso(cx) === peso(ed)) { $('details', cx).open = true; ed.innerHTML = ''; ed.appendChild(cx); ed.classList.add('cc-faq'); }
    }
  }

  /* ---------- produto ---------- */
  // Bandeiras em SVG: o Windows não desenha os emojis de bandeira, mostra só "CN" e "BR".
  function produto() {
    var b = $('.main-product-buy-button-holder'), bt = b && $('.btn', b); if (!bt) return;
    $$('.sku-option>label').forEach(function (l) {
      if (/<i|fa-plane/i.test(l.textContent)) l.textContent = 'Produto internacional';
      if (/^\s*color\s*$/i.test(l.textContent)) l.textContent = 'Cor';
    });
    var fr = $('.main-product-shipping>label');
    if (fr && /SIMULAR/.test(fr.textContent)) fr.textContent = 'Simular frete';
    var tx = [].slice.call(bt.childNodes).filter(function (n) { return n.nodeType === 3 && /^\s*comprar/i.test(n.data) && !/^Comprar agora$/.test(n.data); })[0] || $$('*', bt).filter(function (n) { return !n.children.length && /^\s*comprar( agora)?\s*$/i.test(n.textContent) && n.textContent !== 'Comprar agora'; })[0];
    if (tx) tx.textContent = 'Comprar agora';
    var pr = $('.main-product-prices');
    if (pr && !$('.china-brasil-box')) pr.insertAdjacentElement('afterend', novo('div', '', '<div class="china-top-row"></div><div class="china-divider"></div><div class="china-delivery">📦 Prazo estimado: <strong>15 a 30 dias úteis</strong></div><div class="china-tax">ℹ️ Pode haver incidência de imposto de importação e ICMS.</div>')).className = 'china-brasil-box';
    var rota = $('.china-top-row');
    if (rota && !$('.cc-rota', rota)) {
      rota.innerHTML = '<div class="cc-rota"><div>' + CHINA + '<b>China</b><small>Envio internacional</small></div>' +
        '<div class="cc-voo" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="M22.500 12c0-.9-.8-1.600-1.900-1.600h-5.400L10.200 2.500H8l2.600 7.900H5.700L3.900 8.100H2.200L3.400 12l-1.200 3.900h1.700l1.800-2.300h4.900L8 21.500h2.200l5-7.900h5.400c1.100 0 1.900-.7 1.900-1.600z"/></svg></i></div>' +
        '<div>' + BRASIL + '<b>Brasil</b><small>Entrega nacional</small></div></div>';
    }
    if (!$('#cc-conf')) {
      var li = function (i, t, s) { return '<li>' + ic(i) + '<span><b>' + t + '</b>' + s + '</span></li>'; };
      b.parentNode.insertBefore(novo('ul', 'cc-conf', li('caminhao', 'Enviado da China com rastreio', 'O código chega depois do envio.') + li('volta', '7 dias para desistir', 'Contados do dia em que você recebe.') +
        li('fala', 'Ficou com dúvida?', (WHATS ? '<a href="' + WHATS + '?text=' + encodeURIComponent('Oi! Tenho uma dúvida sobre este produto: ' + location.origin + location.pathname) + '" target="_blank" rel="noopener">Perguntar no WhatsApp</a>' : '<a href="' + FALA + '">Falar com a gente</a>'))), b.nextSibling);
    }
    if (!$('#cc-barra')) {
      var e = novo('div', 'cc-barra', '<a href="' + FALA + '"' + ALVO + '>' + ic('fala') + 'Dúvidas</a><button type="button" class="b-por" aria-label="Adicionar ao carrinho">' + ic('carrinho') + '</button><button type="button" class="b-ja">Comprar agora</button>');
      d.body.appendChild(e);
      $('.b-por', e).addEventListener('click', function () { querPagar = 0; porNoCarrinho(); });
      $('.b-ja', e).addEventListener('click', function () { querPagar = Date.now(); ouvirCarrinho(); porNoCarrinho(); });
    }
  }

  /* Os dois botões da barra usam o botão da própria Yampi, que põe o item e abre o carrinho lateral.
     "Comprar agora" segue dali direto para o pagamento; se a Yampi mudar, ele só abre o carrinho. */
  var querPagar = 0, ouvindo = false;
  function porNoCarrinho() {
    var x = $('.main-product-buy-button-holder .btn'), q = $('.main-product-prices'), f = $('.holder-variant-button:not(.disabled)');
    if (x) x.click(); else if (q) q.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (f && !$('.variant-button.selected', f)) f.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function ouvirCarrinho() {
    if (ouvindo) return;
    var x = $('.main-product-buy-button-holder'), v = null, loja;
    while (x && !(v = x.__vue__)) x = x.parentElement;
    loja = v && v.$store;
    if (!loja || !loja.subscribe || !loja._actions || !loja._actions['cart/redirectToCart']) return;
    ouvindo = true;
    loja.subscribe(function (m) {
      if (m.type !== 'cart/EVENT_ADDED_TO_CART') return;
      var ir = Date.now() - querPagar < 20000 && !(m.payload && m.payload.error);
      querPagar = 0;
      if (ir) loja.dispatch('cart/redirectToCart');
    });
  }

  /* ---------- minha conta, favoritos e vistos ----------
     O endereço da conta da Yampi não aceita código da loja. Esta tela reúne o que é da loja e leva
     aos pedidos, que ficam lá. Favoritos e vistos ficam só no aparelho do cliente. */
  function ler(k) { try { var v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return false; } return true; }
  var FAV = 'c55_favoritos', VIS = 'c55_vistos';
  function ehFav(u) { return ler(FAV).some(function (x) { return x.u === u; }); }
  function aviso(txt, ver) {
    var e = $('#cc-aviso') || d.body.appendChild(novo('div', 'cc-aviso', '<span></span><a href="#favoritos">Ver favoritos</a>'));
    e.setAttribute('role', 'status'); $('span', e).textContent = txt; $('a', e).style.display = ver ? '' : 'none';
    e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 2600);
  }
  function trocaFav(it) {
    var l = ler(FAV), tem = ehFav(it.u);
    l = l.filter(function (x) { return x.u !== it.u; });
    if (!tem) l.unshift(it);
    if (!gravar(FAV, l.slice(0, 60))) { aviso('O seu navegador não deixou salvar.'); return; }
    aviso(tem ? 'Removido dos favoritos' : 'Salvo nos favoritos', !tem);
    pintaFav(); if ($('#cc-conta')) listas();
  }
  function pintaFav() {
    $$('.cc-fav').forEach(function (b) {
      var s = ehFav(b.dataset.u);
      if (b.getAttribute('aria-pressed') !== String(s)) { b.setAttribute('aria-pressed', String(s)); b.setAttribute('aria-label', s ? 'Tirar dos favoritos' : 'Salvar nos favoritos'); }
    });
  }
  function botaoFav(u, pega) {
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'cc-fav'; b.dataset.u = u; b.innerHTML = ic('coracao');
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); trocaFav(pega()); });
    return b;
  }
  function limpo(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function favoritos() {
    $$('.box-product').forEach(function (c) {
      var a = $('a[href$="/p"]', c); if (!a) return;
      var u = a.pathname, b = $('.cc-fav', c);
      if (b && b.dataset.u === u) return;
      if (b) b.remove();
      c.appendChild(botaoFav(u, function () {
        var i = $('.image-ratio img', c);
        return { u: u, n: limpo($('.product-name', c)), p: limpo($('.product-actual-price', c)).replace(/, /, ','), i: i ? i.getAttribute('data-src') || i.src : '' };
      }));
    });
    var pg = $('.main-product-image'), n = $('.main-product-name');
    if (pg && n && /\/p$/.test(location.pathname)) {
      var este = function () {
        var i = $('.main-product-image img');
        return { u: location.pathname, n: limpo(n), p: limpo($('.main-product-prices .actual-price')).replace(/, /, ','), i: i ? i.src : '' };
      };
      if (!$('.cc-fav', pg.parentNode)) { pg.parentNode.style.position = 'relative'; var bt = botaoFav(location.pathname, este); bt.classList.add('c-g'); pg.parentNode.appendChild(bt); }
      var it = este();
      if (it.i) {
        var v = ler(VIS);
        if (!v[0] || v[0].u !== it.u || (it.p && v[0].p !== it.p)) gravar(VIS, [it].concat(v.filter(function (x) { return x.u !== it.u; })).slice(0, 12));
      }
    }
    pintaFav();
  }
  function cartao(x, tira) {
    var e = d.createElement('div'), a = d.createElement('a'), i = d.createElement('img'), n = d.createElement('b');
    if (!/^\/[^/]/.test(x.u)) return e;
    a.href = x.u; i.alt = ''; i.loading = 'lazy'; if (/^https:/.test(x.i)) i.src = x.i;
    n.textContent = x.n; a.appendChild(i); a.appendChild(n);
    if (/R\$/.test(x.p)) { var s = d.createElement('span'); s.textContent = x.p; a.appendChild(s); }
    e.appendChild(a);
    if (tira) e.appendChild(botaoFav(x.u, function () { return x; }));
    return e;
  }
  function listas() {
    [[FAV, '#cc-favs', true], [VIS, '#cc-vis', false]].forEach(function (k) {
      var c = $(k[1]), l = ler(k[0]); c.innerHTML = '';
      l.forEach(function (x) { c.appendChild(cartao(x, k[2])); });
      c.parentNode.classList.toggle('c-nada', !l.length);
    });
    $('#cc-conta .c-qt').textContent = ler(FAV).length || '';
    pintaFav();
  }
  function telaConta() {
    var PED = CONTA + '/pedidos', p = function (i, t, s) { return '<a href="' + PED + '"><i>' + ic(i) + '</i><b>' + t + '</b><small>' + s + '</small></a>'; };
    var at = function (i, t, u) { return '<a href="' + u + '"' + (/^http/.test(u) ? ' target="_blank" rel="noopener"' : '') + '>' + ic(i) + t + '</a>'; };
    var e = novo('div', 'cc-conta', '<div class="c-topo"><div class="c-in"><button class="c-x" type="button" aria-label="Voltar para a loja">' + ic('seta') + '</button><h1>Minha conta</h1>' + DUO + foto('logo-sacola-2') + '</div></div>' +
      '<div class="c-in c-corpo"><section class="c-ola"><i>' + ic('conta') + '</i><div><h2>Olá! Que bom ver você.</h2><p>Já comprou? Entre com o e-mail da compra e o código que chega nele.</p></div><a href="' + CONTA + '/login">Entrar</a>' +
      '<p class="c-novo"><b>Primeira vez aqui?</b> Não precisa se cadastrar antes: sua conta é criada na primeira compra. <a href="/todos-os-produtos">Ver produtos</a></p></section>' +
      '<section class="c-ped"><header><h2>Minhas compras</h2><a href="' + PED + '">Ver todas</a></header><div>' +
      p('cartao', 'A pagar', 'Pix ou boleto esperando') + p('caixa', 'Pago', 'Preparando o envio') + p('caminhao', 'A caminho', 'Com código de rastreio') + p('certo', 'Entregue', 'Compra concluída') +
      '</div><p>Abra a compra para ver em qual etapa ela está, pagar o Pix e pegar o código de rastreio.</p></section>' +
      '<section class="c-ata">' + at('caminhao', 'Rastrear encomenda', RASTREIO) + at('fala', FALAR, FALA) + at('volta', 'Trocas e devoluções', '/atendimento/trocas-e-devolucoes') + at('ajuda', 'Perguntas frequentes', '/atendimento/faq') + '</section>' +
      '<section class="c-lista" id="cc-sfav"><h2>Meus favoritos <em class="c-qt"></em></h2><div class="c-gr" id="cc-favs"></div><div class="c-vz">' + ic('coracao') + '<b>Nenhum favorito ainda</b><p>Toque no coração de um produto para guardar aqui.</p><a href="/todos-os-produtos">Ver produtos</a></div></section>' +
      '<section class="c-lista"><h2>Vistos por último</h2><div class="c-gr" id="cc-vis"></div><div class="c-vz"><p>Os produtos que você abrir aparecem aqui.</p></div></section>' +
      '<p class="c-nota">Favoritos e vistos ficam guardados só neste aparelho. O preço pode mudar: vale o que aparece na página do produto.</p></div>');
    e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Minha conta'); e.tabIndex = -1;
    d.body.appendChild(e);
    $('.c-x', e).addEventListener('click', fecharTela);
    return e;
  }
  var veio = false;
  /* ---------- tela de categorias (botão da barra de baixo) ----------
     Os produtos vêm da própria página da categoria, lida só quando o cliente toca nela. */
  var LIDAS = {}, atual = 0;
  function lerCategoria(u) {
    return LIDAS[u] || (LIDAS[u] = fetch(u, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (t) {
      var pg = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.box-product', pg).map(function (c) {
        var a = $('a[href$="/p"]', c), i = $('.image-ratio img', c), z = $('product-card-prices', c), v = {};
        try { v = JSON.parse(z.getAttribute(':product')).prices.data; } catch (e) { v = {}; }
        return a && { u: a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), n: limpo($('.product-name', c)), i: i ? i.getAttribute('data-src') || '' : '', p: v.price_discount > 0 ? v.price_discount_formated : '', d: v.percent_discount > 0 ? Math.round(v.percent_discount) : 0, k: v.installments && v.installments.data && v.installments.data.max_installment > 1 ? v.installments.data.text || '' : '' };
      }).filter(function (x) { return x && !vistos[x.u] && (vistos[x.u] = 1); });
    }).catch(function (e) { delete LIDAS[u]; throw e; }));
  }
  function mostraCategoria(n) {
    atual = n; try { sessionStorage.c55_cat = n; } catch (e) { /* sem memória da aba */ }
    var c = ATALHOS[n], f = FAIXAS[c[1].slice(1)] || [c[0], ''], q = $('#cc-cats .t-q');
    $$('#cc-cats .t-l button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); });
    q.innerHTML = '<a class="t-faixa" href="' + c[1] + '">' + foto(c[2] + '-g') + '<b>' + f[0] + '</b><small>' + f[1] + '</small></a><div class="t-p" aria-live="polite"><div class="t-esp"></div><div class="t-esp"></div><div class="t-esp"></div><div class="t-esp"></div></div>';
    q.scrollTop = 0;
    var p = $('.t-p', q), poe = function (l, max) {
      var g = novo('div', '', ''); g.className = 't-g';
      l.slice(0, max).forEach(function (x) { g.appendChild(cartao(x, true)); });
      p.appendChild(g);
    };
    lerCategoria(c[1]).then(function (l) {
      if (atual !== n) return;
      p.innerHTML = '';
      if (l.length) {
        poe(l, 12);
        p.insertAdjacentHTML('beforeend', '<a class="t-tudo" href="' + c[1] + '">' + (n === 7 ? 'Ver a loja inteira' : 'Ver tudo em ' + c[0]) + '</a>');
        pintaFav(); return;
      }
      p.innerHTML = '<div class="t-vz">' + icone(c[3]) + '<b>Ainda sem produtos aqui</b><p>Estamos escolhendo o que vai entrar nesta categoria.</p></div>';
      if (c[1] === '/mais-vendidos') return;
      return lerCategoria('/mais-vendidos').then(function (m) {
        if (atual !== n || !m.length) return;
        p.insertAdjacentHTML('beforeend', '<h2>Enquanto isso, veja os mais vendidos</h2>'); poe(m, 4); pintaFav();
      });
    }).catch(function () {
      if (atual !== n || $('.t-vz', p)) return;
      p.innerHTML = '<div class="t-vz"><b>Não deu para carregar</b><p>Confira a sua internet ou abra a página da categoria.</p><a class="t-tudo" href="' + c[1] + '">Abrir ' + c[0] + '</a></div>';
    });
  }
  function telaCategorias() {
    var e = novo('div', 'cc-cats', '<div class="t-topo"><h1>Categorias</h1><form action="/busca" role="search"><input name="q" type="search" placeholder="O que você procura?" aria-label="Buscar na loja" autocomplete="off"><button aria-label="Buscar"><svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4.500 4.500"/></svg></button></form></div>' +
      '<div class="t-m"><div class="t-l">' + ATALHOS.map(function (c) { return '<button type="button"><img src="' + B + 'icone-' + c[3] + '.webp" alt="" width="40" height="40">' + c[0] + '</button>'; }).join('') + '</div><div class="t-q"></div></div>');
    e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Categorias'); e.tabIndex = -1;
    d.body.appendChild(e);
    $$('.t-l button', e).forEach(function (b, i) { b.addEventListener('click', function () { mostraCategoria(i); }); });
    var u = location.pathname.split('/')[1], n = ATALHOS.map(function (c) { return c[1]; }).indexOf('/' + u);
    /* ao voltar de um produto, reabre a mesma categoria */
    if (n < 0) try { n = +sessionStorage.c55_cat || 0; } catch (x) { n = 0; }
    mostraCategoria(ATALHOS[n] ? n : 0);
    return e;
  }
  function rotaCategorias() {
    var sim = location.hash === '#categorias', e = $('#cc-cats');
    h.classList.toggle('cc-cats-on', sim);
    if (!sim) return;
    if (h.classList.contains('cc-aberto')) abrir(false);
    (e || telaCategorias()).focus();
  }
  /* sai da tela aberta sem deixar um passo a mais no botão voltar */
  function fecharTela() { if (veio) history.back(); else { history.replaceState(null, '', location.pathname + location.search); rota(); } }
  function rota() {
    rotaCategorias();
    var s = location.hash, sim = s === '#conta' || s === '#favoritos', e = $('#cc-conta');
    if (!sim) { if (e && h.classList.contains('cc-conta-on')) h.classList.remove('cc-conta-on'); return; }
    if (h.classList.contains('cc-aberto')) abrir(false);
    if (!e) e = telaConta();
    listas(); h.classList.add('cc-conta-on'); e.scrollTop = 0; e.focus();
    if (s === '#favoritos') $('#cc-sfav').scrollIntoView();
  }
  addEventListener('hashchange', function () { veio = true; rota(); });
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/minha-conta"], .rkt-header-shopping-page-redirect');
    if (!a || a.closest('#cc-conta') || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); e.stopPropagation(); location.hash = 'conta';
  }, true);

  /* ---------- marca ---------- */
  function trocaNome(r) {
    if (!r) return;
    var w = d.createTreeWalker(r, 4), n;
    while ((n = w.nextNode())) {
      if (!/1688|@china55/.test(n.data) || /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue;
      n.data = n.data.replace(/[\w.]+@(1688global|china55)\.com\.br/ig, EMAIL).replace(/1688 ?(global|brazil|brasil)/ig, 'China 55');
      var l = n.parentNode.closest('a[href^="mailto:"]');
      if (l) { if (EMAIL) l.href = 'mailto:' + EMAIL; else (l.closest('li') || l).style.display = 'none'; }
    }
  }
  var LAN = '<svg viewBox="0 0 40 40" class="c-lan"><path d="M20 .5v5M20 34v5.500M15.500 34v3.500M24.500 34v3.500" stroke="#FFC21A" stroke-width="2.200" stroke-linecap="round"/><rect x="13" y="4" width="14" height="4" rx="1.500" fill="#08713A"/><rect x="13" y="32" width="14" height="4" rx="1.500" fill="#08713A"/><ellipse cx="20" cy="20" rx="19" ry="13" fill="#FFC928"/><path d="M12.500 8.200q-6.500 11.800 0 23.600M27.500 8.200q6.500 11.800 0 23.600" stroke="#E9A400" stroke-width="1.200" fill="none"/><text x="19.700" y="26.600" text-anchor="middle" font-family="Onest,system-ui,sans-serif" font-weight="800" font-size="18.500" letter-spacing="-.8" fill="#08713A">55</text></svg>';
  function marca() {
    var ab = B + 'icone-sacola.png';
    $$('link[rel="icon"], link[rel="shortcut icon"]').forEach(function (l) { if (l.getAttribute('href') !== ab) l.href = ab; });
    var logo = B + 'logo-sacola-2.webp';
    $$('.header .logo img, .holder-footer-logo .logo img').forEach(function (i) {
      if (i.getAttribute('src') !== logo) { i.src = logo; i.alt = 'China 55'; i.removeAttribute('data-src'); }
    });
    var t = $('.holder-footer-logo .-description');
    if (t && !t.dataset.c55) { t.dataset.c55 = 1; t.textContent = 'Achados da China, com envio para todo o Brasil.'; }
    if (/1688/.test(d.title)) d.title = d.title.replace(/1688 ?(brazil|brasil|global)?/ig, 'China 55');
    $$('.collection-name').forEach(function (c) { if (/^\s*Ultimos Lan/.test(c.textContent) && !c.children.length) c.textContent = 'Últimos lançamentos'; });
    trocaNome($('.footer')); trocaNome($('#section-header'));
  }
  /* o tema antigo tem laranja fixo em vários estilos: troca pelo vermelho */
  function cores() {
    $$('style:not([data-c55])').forEach(function (s) {
      s.dataset.c55 = 1;
      var a = s.textContent, b = a.replace(/#ff5c00|#ff6b00|#ff6a1a/ig, '#D3121F').replace(/255, ?92, ?0/g, '211,18,31').replace(/#fff8f5/ig, '#FFF4F3');
      if (a !== b) s.textContent = b;
    });
  }

  function tudo() {
    [cores, menu, barraTopo, inicio, categoria, ajuda, produto, favoritos, selos, rodape, marca].forEach(function (f) {
      try { f(); } catch (e) { if (window.console) console.warn('China 55:', f.name, e); }
    });
  }
  var fila;
  /* a página só aparece com o visual novo montado: celular espera o app.css e o app.js; computador, a primeira passada */
  var faltam = 2, comecou = false, celular = innerWidth <= 768;
  function passo() { if (!--faltam) h.classList.add('c55-ok'); }
  setTimeout(function () { h.classList.add('c55-ok'); }, 2500);

  /* ---------- barra de baixo do celular ---------- */
  var IB = {
    inicio: '<svg viewBox="0 0 24 24"><path d="M3.500 11L12 3.800 20.500 11v8.200a1.300 1.300 0 01-1.300 1.300H15v-5.700H9v5.700H4.800a1.300 1.300 0 01-1.300-1.300z"/></svg>',
    categorias: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.500"/><rect x="14" y="3" width="7" height="7" rx="1.500"/><rect x="3" y="14" width="7" height="7" rx="1.500"/><rect x="14" y="14" width="7" height="7" rx="1.500"/></svg>',
    atendimento: '<svg viewBox="0 0 24 24"><path d="M12 3.500c-5 0-9 3.500-9 7.900 0 2.500 1.300 4.700 3.300 6.100L5.700 21l4-2c.7.200 1.500.300 2.300.300 5 0 9-3.500 9-7.900s-4-7.900-9-7.900z"/><path class="b" d="M8.300 11.400h.01M12 11.400h.01M15.700 11.400h.01"/></svg>',
    carrinho: '<svg viewBox="0 0 24 24"><path d="M2.500 4h2.300l2.300 11.200h10.900L20.500 7.200H5.500"/><path d="M8.700 18.300a1.300 1.300 0 100 2.600 1.300 1.300 0 000-2.600zM16.700 18.300a1.300 1.300 0 100 2.600 1.300 1.300 0 000-2.600z"/></svg>',
    conta: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.300"/><path d="M4 20.500c0-4 3.500-6.300 8-6.300s8 2.300 8 6.300z"/></svg>'
  };
  function barra() {
    if (!celular || $('.mobile-app-menu.c55-b')) return;
    var velha = $('.mobile-app-menu'); if (velha) velha.remove();
    var i = function (n, u, tx, x) { return '<a class="menu-item' + (n === 'ofertas' ? ' destaque' : '') + '" data-page="' + n + '" href="' + u + '"' + (x || '') + '>' + (n === 'ofertas' ? LAN : IB[n]) + '<small>' + tx + '</small></a>'; },
      at = i('atendimento', FALA, 'Atendimento', ALVO), ini = i('inicio', '/', 'Início'), of = i('ofertas', '/ofertas', 'Ofertas'), co = i('conta', '#conta', 'Conta');
    var e = novo('nav', '', ini + at + of + i('carrinho', '#carrinho', 'Carrinho') + co);
    e.className = 'mobile-app-menu c55-b nova'; e.setAttribute('aria-label', 'Menu principal');
    var p = location.pathname, on = p === '/' ? 'inicio' : /^\/ofertas/.test(p) ? 'ofertas' : /^\/atendimento/.test(p) ? 'atendimento' : '';
    if (on) $('[data-page=' + on + ']', e).classList.add('active');
    d.body.appendChild(e);
  }

  function vigia() {
    if (comecou) return; comecou = true;
    tudo(); rota(); h.classList.add('c55-pronto'); if (!celular) h.classList.add('c55-ok');
    new MutationObserver(function () { if (!fila) fila = setTimeout(function () { fila = 0; tudo(); }, 120); }).observe(d.body, { childList: true, subtree: true });
  }
  /* peças usadas por app.js, o modo aplicativo do celular */
  window.__c55api = { B: B, DUO: DUO, PONTE: PONTE, ic: ic, icone: icone, foto: foto, ATALHOS: ATALHOS, NA_FRENTE: NA_FRENTE, QUADROS: QUADROS, WHATS: WHATS, FALA: FALA, ALVO: ALVO, RASTREIO: RASTREIO, ler: ler, gravar: gravar, lerCategoria: lerCategoria, cartao: cartao, pintaFav: pintaFav, aviso: aviso, fecharTela: fecharTela, passo: passo };
  /* começa assim que a loja da Yampi monta a página, sem esperar as imagens */
  (function espera() { var a = $('#app'); if (a && a.__vue__ || d.readyState === 'complete') vigia(); else setTimeout(espera, 30); })();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', barra); else barra();

  /* modo aplicativo do celular, no ar para todos desde 29/12/2026. Para desligar: APP = false. */
  var APP = true;
  try {
    if (APP && celular) {
      var es = d.createElement('style'), fo = d.createElement('link'), co = d.createElement('script');
      es.textContent = '@view-transition{navigation:auto}';
      h.classList.add('app');
      fo.rel = 'stylesheet'; fo.href = B + 'app.css'; fo.onload = fo.onerror = passo;
      co.src = B + 'app.js'; co.onerror = passo;
      d.head.appendChild(es); d.head.appendChild(fo); d.head.appendChild(co);
    } else if (celular) { faltam = 1; d.addEventListener('DOMContentLoaded', passo); }
  } catch (e) { if (window.console) console.warn('China 55 app:', e); }
})();
