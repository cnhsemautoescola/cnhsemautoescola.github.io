// Link do checkout da Hotmart (produto principal). Vazio = botões levam para a página da oferta sem vender.
// Checkout SIMPLES (sem checkoutMode=10) desde 10/12/2026: no celular o personalizado mostrava 3 banners e o formulário só depois de 1 tela de rolagem; 33 cliques em comprar e só 1 Pix real.
const CHECKOUT = "https://pay.hotmart.com/I108799445G?off=rn2ssrgj";
const PRECO = "19,90";

// Contador do funil: +1 por etapa, uma vez por visita (aba), separado em "ad" (anúncio Meta, utm_source=meta), "g" (Google Ads, utm_source=google) e "org".
// Sem cookie e sem dado pessoal: só soma números. Ler os totais com `python funil.py`.
// De onde veio a visita (fica guardado na aba): também vai no src do checkout, para a venda aparecer marcada na Hotmart.
function origem() {
  try {
    const s = sessionStorage;
    if (/utm_source=meta/.test(location.search)) s.origem = "ad";
    if (/utm_source=google/.test(location.search)) s.origem = "g";
    return s.origem || "org";
  } catch (e) { return "org"; }
}
function registra(etapa) {
  try {
    if (/^(localhost|127\.)/.test(location.hostname)) return;   // prévia local não conta visita
    const s = sessionStorage;
    const k = origem() + "-" + etapa;
    if (s["c-" + k]) return;
    s["c-" + k] = 1;
    fetch("https://abacus.jasoncameron.dev/hit/cnhsemautoescola-site/" + k, { keepalive: true, mode: "no-cors" }).catch(() => {});
  } catch (e) {}
}
