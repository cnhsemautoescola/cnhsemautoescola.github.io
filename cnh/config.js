// Link do checkout da Hotmart (produto principal). Vazio = botões levam para a página da oferta sem vender.
// checkoutMode=10 = página personalizada (capa do Manual + bônus R$ 0,00 + formulário; garantia embaixo). Religada em 10/12/2026 à noite a pedido do usuário; à tarde ficou no checkout simples (sem bônus nem garantia).
const CHECKOUT = "https://pay.hotmart.com/I108799445G?off=rn2ssrgj&checkoutMode=10";
const PRECO = "19,90";
// Pop-up de saída (11/12/2026, pedido do usuário): cupom da Hotmart que leva os R$ 19,90 a R$ 9,99. Só aparece no pop-up.
const CUPOM_SAIDA = "MANUAL999";

// Contador do funil: +1 por etapa, uma vez por visita (aba), separado em "ad" (anúncio Meta, utm_source=meta), "g" (Google Ads, utm_source=google), "ig" (links do ManyChat, ?src=ig-*) e "org".
// Sem cookie e sem dado pessoal: só soma números. Ler os totais com `python funil.py`.
// De onde veio a visita (fica guardado na aba): também vai no src do checkout, para a venda aparecer marcada na Hotmart.
function origem() {
  try {
    const s = sessionStorage;
    if (/utm_source=meta|src=ad-meta/.test(location.search)) s.origem = "ad";   // os anúncios de 11/12 usam ?src=ad-meta-*
    if (/utm_source=google/.test(location.search)) s.origem = "g";
    if (/src=ig-/.test(location.search)) s.origem = "ig";   // links do ManyChat no Direct (desde 11/12)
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
