// Link do checkout da Hotmart (produto principal). Vazio = botões levam para a página da oferta sem vender.
// checkoutMode=10 abre a página de pagamento "Guia com complementos" (com os order bumps); sem ele a Hotmart mostra o checkout simples.
const CHECKOUT = "https://pay.hotmart.com/I108799445G?off=rn2ssrgj&checkoutMode=10";
const PRECO = "19,90";

// Contador do funil: +1 por etapa, uma vez por visita (aba), separado em "ad" (anúncio Meta, utm_source=meta), "g" (Google Ads, utm_source=google) e "org".
// Sem cookie e sem dado pessoal: só soma números. Ler os totais com `python funil.py`.
function registra(etapa) {
  try {
    const s = sessionStorage;
    if (/utm_source=meta/.test(location.search)) s.origem = "ad";
    if (/utm_source=google/.test(location.search)) s.origem = "g";
    const k = (s.origem || "org") + "-" + etapa;
    if (s["c-" + k]) return;
    s["c-" + k] = 1;
    fetch("https://abacus.jasoncameron.dev/hit/cnhsemautoescola-site/" + k, { keepalive: true, mode: "no-cors" }).catch(() => {});
  } catch (e) {}
}
