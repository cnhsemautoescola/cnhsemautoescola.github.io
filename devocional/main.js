/* Entre o Luto e a Saudade · comportamento da página. As opções ficam no config.js. */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add("js");

  /* ---------- Preço, ano e textos que vêm da configuração ---------- */
  var preco = "R$ " + Number(C.PRECO_PRODUTO || 0).toFixed(2).replace(".", ",");
  $$("[data-preco]").forEach(function (e) { e.textContent = preco; });
  $$("[data-ano]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  var demo = !!C.MODO_DEMONSTRACAO || !C.LINK_CHECKOUT;  // sem link de checkout a página nunca finge vender
  $$("[data-demo-nota]").forEach(function (e) { e.hidden = !demo; });
  function mostra(sel, texto) { $$(sel).forEach(function (e) { if (texto) { e.textContent = texto; e.hidden = false; } }); }
  mostra("[data-pagamento]", C.PAGAMENTO);
  mostra("[data-entrega]", C.ENTREGA);
  mostra("[data-entrega-faq]", C.ENTREGA);
  mostra("[data-fornecedor]", C.FORNECEDOR);
  if (C.GARANTIA_DIAS > 0) { $("#garantia").hidden = false; $("[data-garantia]").textContent = C.GARANTIA_DIAS; }
  if (C.WHATSAPP_SUPORTE) $$("[data-zap]").forEach(function (a) { a.href = "https://wa.me/" + C.WHATSAPP_SUPORTE; a.target = "_blank"; a.rel = "noopener"; });
  if (C.EMAIL_SUPORTE) $$("[data-email]").forEach(function (a) { a.href = "mailto:" + C.EMAIL_SUPORTE; a.textContent = C.EMAIL_SUPORTE; });

  /* Vídeo: só existe na página se o arquivo foi informado; nada carrega antes do toque no play */
  if (C.LINK_VIDEO) {
    var v = $("#video video");
    v.src = C.LINK_VIDEO;
    if (C.CAPA_VIDEO) v.poster = C.CAPA_VIDEO;
    $("#video").hidden = false;
  }
  /* Depoimentos: só os da configuração (verdadeiros e autorizados). Com eles, a seção aparece. */
  if (C.DEPOIMENTOS && C.DEPOIMENTOS.length) {
    C.DEPOIMENTOS.forEach(function (d) {
      var b = document.createElement("blockquote"), p = document.createElement("p"), f = document.createElement("footer");
      p.textContent = d.texto; f.textContent = d.nome; b.appendChild(p); b.appendChild(f);
      $("#lista-depoimentos").appendChild(b);
    });
    $("#depoimentos").hidden = false;
  }

  /* ---------- Medição: desligada até haver ID no config E o visitante aceitar ---------- */
  var temRastreio = !!(C.META_PIXEL_ID || C.GOOGLE_ANALYTICS_ID || C.TIKTOK_PIXEL_ID), ligado = false;
  var NOMES = {  // só o nome do evento sai daqui: nunca a leitura aberta, a situação escolhida ou qualquer dado da pessoa
    ver_produto: ["ViewContent", "view_item", "ViewContent"],
    inicio_checkout: ["InitiateCheckout", "begin_checkout", "InitiateCheckout"]
    // compra confirmada: quem avisa é a Hotmart (integração da plataforma), nunca um clique nesta página
  };
  function evento(nome) {
    if (!ligado || !NOMES[nome]) return;
    var n = NOMES[nome];
    if (window.fbq) window.fbq(n[0] === "ViewContent" || n[0] === "InitiateCheckout" ? "track" : "trackCustom", n[0]);
    if (window.gtag) window.gtag("event", n[1]);
    if (window.ttq) window.ttq.track(n[2]);
  }
  function script(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function ligaRastreio() {
    if (ligado) return;
    ligado = true;
    if (C.META_PIXEL_ID) {
      window.fbq = function () { window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments); };
      window._fbq = window.fbq; window.fbq.push = window.fbq; window.fbq.loaded = true; window.fbq.version = "2.0"; window.fbq.queue = [];
      script("https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", C.META_PIXEL_ID); window.fbq("track", "PageView");
    }
    if (C.GOOGLE_ANALYTICS_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      script("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.GOOGLE_ANALYTICS_ID));
      window.gtag("js", new Date()); window.gtag("config", C.GOOGLE_ANALYTICS_ID);
    }
    if (C.TIKTOK_PIXEL_ID) {
      var t = window.ttq = window.ttq || [];
      ["page", "track"].forEach(function (m) { t[m] = function () { t.push([m].concat([].slice.call(arguments))); }; });
      script("https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=" + encodeURIComponent(C.TIKTOK_PIXEL_ID) + "&lib=ttq");
      t.page();
    }
    evento("ver_produto");
  }
  if (temRastreio) {
    var escolha = null;
    try { escolha = localStorage.getItem("consentimento"); } catch (e) {}
    if (escolha === "sim") ligaRastreio();
    else if (escolha !== "nao") $("#consent").hidden = false;
    $$("[data-consent]").forEach(function (b) {
      b.addEventListener("click", function () {
        try { localStorage.setItem("consentimento", b.dataset.consent); } catch (e) {}
        $("#consent").hidden = true;
        if (b.dataset.consent === "sim") ligaRastreio();
      });
    });
  }

  /* ---------- Botões de compra: um destino só, definido no config.js ---------- */
  var PERMITIDOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck"];
  function linkCheckout() {
    var u = new URL(C.LINK_CHECKOUT, location.href), q = new URLSearchParams(location.search);
    PERMITIDOS.forEach(function (k) { if (q.get(k) && !u.searchParams.has(k)) u.searchParams.set(k, q.get(k)); });
    return u.href;
  }
  var dDemo = $("#demo");
  $$("[data-comprar]").forEach(function (a) {
    if (!demo) a.href = linkCheckout();
    a.addEventListener("click", function (e) {
      evento("inicio_checkout");
      if (!demo) return;           // segue para o checkout
      e.preventDefault();
      if (!dDemo.open) dDemo.showModal();
    });
  });
  $$("[data-fecha]").forEach(function (b) { b.addEventListener("click", function () { dDemo.close(); }); });
  $$("dialog").forEach(function (d) {  // toque fora da caixa fecha
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  });

  /* ---------- Cabeçalho e menu do celular ---------- */
  var topo = $("#topo"), menuBt = $(".menu-bt");
  function rolou() { topo.classList.toggle("rolou", window.scrollY > 24); }
  rolou(); window.addEventListener("scroll", rolou, { passive: true });
  function menu(abre) {
    topo.classList.toggle("aberto", abre);
    menuBt.setAttribute("aria-expanded", abre);
    menuBt.setAttribute("aria-label", abre ? "Fechar o menu" : "Abrir o menu");
  }
  menuBt.addEventListener("click", function () { menu(!topo.classList.contains("aberto")); });
  $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { menu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  /* ---------- Música de fundo ---------- */
  /* Nenhum navegador deixa o som começar sozinho: tenta ao abrir e, se for barrado, começa no primeiro toque na página.
     Quem desliga no botão não ouve de novo (a escolha fica guardada). */
  var musica = $("#musica"), som = $("#som"), querSom = true;
  try { querSom = localStorage.getItem("musica") !== "nao"; } catch (e) {}
  musica.volume = 0.35;
  function toca() { var p = musica.play(); if (p) p.catch(function () {}); }
  function pintaSom() {
    var t = !musica.paused;
    som.setAttribute("aria-pressed", t);
    som.setAttribute("aria-label", t ? "Pausar a música de fundo" : "Tocar a música de fundo");
    $("span", som).textContent = t ? "Pausar música" : "Tocar música";
  }
  musica.addEventListener("play", pintaSom);
  musica.addEventListener("pause", pintaSom);
  som.addEventListener("click", function () {
    querSom = musica.paused;
    try { localStorage.setItem("musica", querSom ? "sim" : "nao"); } catch (e) {}
    if (querSom) toca(); else musica.pause();
  });
  function primeiroToque(e) { if (querSom && musica.paused && !som.contains(e.target)) toca(); }
  ["pointerup", "touchend", "keydown"].forEach(function (ev) { document.addEventListener(ev, primeiroToque, { passive: true }); });
  document.addEventListener("visibilitychange", function () {  // aba escondida não fica tocando
    if (document.hidden) musica.pause(); else if (querSom) toca();
  });
  if (querSom) toca();

  /* ---------- Entrada suave ao rolar ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".rv").forEach(function (e) { io.observe(e); });
  } else $$(".rv").forEach(function (e) { e.classList.add("on"); });

  /* ---------- Botão fixo do celular: depois da primeira dobra, fora da oferta e do rodapé ---------- */
  var fixo = $("#fixo");
  if ("IntersectionObserver" in window) {
    var vendo = new Set();
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? vendo.add(e.target) : vendo.delete(e.target); });
      var on = vendo.size === 0;
      fixo.classList.toggle("on", on);
      fixo.setAttribute("aria-hidden", !on);
      $("a", fixo).tabIndex = on ? 0 : -1;
    });
    [$("#inicio"), $("#oferta"), $("#fim"), $(".rodape")].forEach(function (e) { io2.observe(e); });
    document.body.classList.add("com-fixo");
  }

  /* ---------- Vídeo do mar: quem pediu menos movimento ao aparelho vê só a imagem parada ---------- */
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) $$("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
})();
