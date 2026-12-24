// Simulado de 5 questões dentro da página de venda (página única, pedido do usuário em 05/12/2026).
// Tudo acontece no cartão #demo; no fim a oferta vem antes da nota, para o grátis não matar a vontade de comprar.
const N = 5, L = "ABCD", ANEL = 339.3;  // ANEL = comprimento do círculo do resultado (2πr, r = 54)
const $ = s => document.querySelector(s);
let fila = [], i = 0, acertos = 0;

function embaralha(a) { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

function linkCompra(o) {
  return CHECKOUT ? CHECKOUT + (CHECKOUT.includes("?") ? "&" : "?") + "src=" + origem() + "-" + o : "#comprar";
}

function opcoes(q) {
  return embaralha([q.c, ...q.e]).map((o, k) => `<button class="op" data-ok="${o === q.c}"><b>${L[k]}</b><span>${o}</span></button>`).join("")
    + `<div class="expl"><span></span><span class="lei"></span></div>`;
}

// Marca certa e errada dentro de `raiz`, mostra o comentário com o fundamento e devolve se acertou.
function corrige(raiz, b, q) {
  const ok = b.dataset.ok === "true";
  raiz.querySelectorAll(".op").forEach(x => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("certa"); });
  if (!ok) b.classList.add("errada");
  const ex = raiz.querySelector(".expl");
  ex.classList.add("vis");
  ex.children[0].innerHTML = `<b class="${ok ? "s" : "n"}">${ok ? "✓ Acertou." : "✕ Errou."}</b> ${q.x}`;
  ex.children[1].textContent = "Fundamento: " + q.f;
  return ok;
}

function iniciar() {
  fila = embaralha(QUESTOES).slice(0, N); i = 0; acertos = 0;
  $("#demo").classList.remove("fim");
  mostrar();
}

function mostrar() {
  const el = $("#demo"), q = fila[i];
  el.innerHTML = `<div class="qtopo"><span class="tag">${q.t}</span><span>Pergunta ${i + 1} de ${N}</span></div>
    <div class="barra"><i style="width:${i / N * 100}%"></i></div>
    <p class="pergunta">${q.p}</p>${opcoes(q)}
    <button class="btn grande" hidden>${i + 1 < N ? "Próxima pergunta →" : "Ver meu resultado →"}</button>`;
  el.querySelectorAll(".op").forEach(b => b.onclick = () => {
    if (corrige(el, b, q)) acertos++;
    if (i === 0) registra("q1");
    const p = el.querySelector(".btn");
    p.hidden = false;
    p.onclick = () => {
      i++;
      i < N ? mostrar() : resultado();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    p.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

// A nota aparece na hora (06/12/2026): segurar a nota atrás da oferta afastava (4 terminaram, 0 clicaram em nada).
// Logo abaixo da nota vem a oferta curta, com o preço só agora, depois que a pessoa sentiu a prova.
function resultado() {
  registra("fim"); registra("nota");
  document.body.classList.add("terminou");
  const el = $("#demo"), pct = acertos / N, faixa = pct === 1 ? 2 : pct >= 2 / 3 ? 1 : 0;
  const ver = [
    "Do jeito que está, você reprovaria.",
    "Passaria, mas no limite.",
    "Mandou bem! Mas foram só 5."
  ][faixa];
  const sub = [
    "Na prova real: 30 questões, precisa acertar 20.",
    "Na prova real: 30 questões. Nervoso derruba a nota.",
    "A prova real tem 30. Treine com simulados completos."
  ][faixa];
  el.classList.add("fim");  // o cartão sai do amarelo de placa e vira o cartão escuro da oferta
  el.innerHTML = `
    <div class="resultado">
      <div class="anel f${faixa}">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="54"/><circle class="pr" cx="60" cy="60" r="54" style="--alvo:${(ANEL * (1 - pct)).toFixed(1)}"/></svg>
        <div class="nota"><span>${acertos}<small>/${N}</small></span></div>
      </div>
      <p class="veredito">${ver}</p>
      <p class="mut">${sub}</p>
    </div>
    <div class="mini-oferta">
      <p class="mo-tit">Treine até passar</p>
      <ul class="ico"><li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.700 2.700L16 9.500"/></svg><span><b>225</b> questões comentadas</span></li><li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.500 10h7M8.500 14h7M8.500 18h4"/></svg><span><b>3</b> simulados de 30</span></li><li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l6 6-6 6-6-6z"/><path d="M12 15v6"/></svg><span><b>120</b> placas com imagem</span></li></ul>
      <p class="mo-preco">R$ ${PRECO} <small>PDF na hora · garantia de 15 dias</small></p>
      <a class="btn grande compra" href="${linkCompra("site-nota")}" onclick="registra('compra-nota')">Quero o manual por R$ ${PRECO} →</a>
      <a class="mo-ver" href="#guia">Ver as páginas do manual antes ↓</a>
    </div>
    <button class="refaz" onclick="iniciar()">Refazer com outras perguntas</button>`;
  ativaFx(el);
}

registra("pagina");
iniciar();
