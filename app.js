// Simulado de 5 questões dentro da página de venda (página única, pedido do usuário em 05/12/2026).
// Tudo acontece no cartão #demo; no fim a oferta vem antes da nota, para o grátis não matar a vontade de comprar.
const N = 5, L = "ABCD", ANEL = 339.3;  // ANEL = comprimento do círculo do resultado (2πr, r = 54)
const $ = s => document.querySelector(s);
let fila = [], i = 0, acertos = 0;

function embaralha(a) { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

function linkCompra(origem) {
  return CHECKOUT ? CHECKOUT + (CHECKOUT.includes("?") ? "&" : "?") + "src=" + origem : "#comprar";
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

function resultado() {
  registra("fim");
  const el = $("#demo"), pct = acertos / N, faixa = pct === 1 ? 2 : pct >= 2 / 3 ? 1 : 0;
  const ver = [
    "Neste ritmo você ainda não passaria. A boa notícia: dá para resolver estudando o que realmente cai.",
    "Neste ritmo você passaria, mas no limite. Na prova real, um dia de nervoso derruba a nota.",
    `Muito bem! Mas foram só ${N} perguntas: a prova tem 30, de todos os temas. Treine com simulados completos antes de agendar.`
  ][faixa];
  el.innerHTML = `
    <div class="fim-teste">
      <p class="eyebrow centro">Você terminou as ${N} perguntas</p>
      <h3 class="pronto">Sua nota está pronta.</h3>
      <p class="mut">Antes de ver: na prova do DETRAN são <b>30 questões</b> e você precisa de <b>20 acertos</b>.
      Estas ${N} saíram do guia, que tem <b>150 questões comentadas e 3 simulados completos</b>.</p>
      <a class="btn grande compra" href="${linkCompra("site-simulado")}" onclick="registra('compra-simulado')">Quero o guia por R$ ${PRECO} →</a>
      <button class="btn fan grande" id="ver-nota">Ver minha nota</button>
    </div>
    <div class="resultado" id="nota" hidden>
      <div class="anel f${faixa}">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="54"/><circle class="pr" cx="60" cy="60" r="54" style="--alvo:${(ANEL * (1 - pct)).toFixed(1)}"/></svg>
        <div class="nota"><span>${acertos}<small>/${N}</small></span></div>
      </div>
      <p class="veredito">${ver}</p>
      <p class="mut">Você fez <b>${Math.round(pct * 100)}%</b>. Para passar na prova são 20 de 30 (67%).</p>
      <a class="btn grande compra" href="${linkCompra("site-nota")}" onclick="registra('compra-nota')">Quero o guia completo →</a>
      <button class="btn fan" onclick="iniciar()">Refazer com outras perguntas</button>
    </div>`;
  $("#ver-nota").onclick = () => {
    registra("nota");
    $(".fim-teste").remove();
    $("#nota").hidden = false;
    ativaFx(el);
  };
}

registra("pagina");
iniciar();
