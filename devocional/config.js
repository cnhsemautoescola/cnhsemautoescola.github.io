/* Entre o Luto e a Saudade: configuração única da página.
   Tudo o que muda sem mexer no resto do site está aqui. Depois de alterar, troque o "?v=" deste arquivo no index.html. */
window.CONFIG = {
  PRECO_PRODUTO: 49.90,        // preço em reais; aparece na oferta e na demonstração
  LINK_CHECKOUT: "https://pay.hotmart.com/Y109211463A?checkoutMode=10", // produto 9437223; link do checkout da Hotmart (ex.: "https://pay.hotmart.com/XXXXXXXX")
  MODO_DEMONSTRACAO: false,    // à venda desde 26/12/2026 (ordem do dono); true = os botões de compra abrem só um aviso; false = vão para o LINK_CHECKOUT

  LINK_AMOSTRA: "./assets/amostra.pdf",
  LINK_VIDEO: "",              // arquivo .mp4 do vídeo de apresentação; vazio = a seção do vídeo não aparece
  CAPA_VIDEO: "",              // imagem de capa do vídeo

  WHATSAPP_SUPORTE: "5567981016297",              // o mesmo da página da editora
  EMAIL_SUPORTE: "contato@edicoesliberna.com.br",

  // Só preencha depois de configurar na Hotmart. Vazio ou zero = não aparece na página.
  GARANTIA_DIAS: 15,           // configurado na Hotmart em 26/12/2026; prazo de garantia (dias)
  PAGAMENTO: "Pix, cartão ou boleto. Pagamento processado pela Hotmart.", // ex.: "Pix, cartão ou boleto. Pagamento processado pela Hotmart."
  ENTREGA: "",                 // ex.: "O acesso chega no seu e-mail assim que o pagamento é aprovado."
  FORNECEDOR: "",              // razão social e CNPJ de quem vende

  // Depoimentos: só verdadeiros e autorizados. Enquanto a lista estiver vazia, a seção fica oculta.
  DEPOIMENTOS: [],             // ex.: [{ texto: "…", nome: "Maria, Campo Grande (MS)" }]

  // Medição de anúncios: desligada enquanto os campos estiverem vazios. Com algum preenchido,
  // a página pede o consentimento do visitante antes de carregar qualquer rastreador.
  META_PIXEL_ID: "",
  GOOGLE_ANALYTICS_ID: "",
  TIKTOK_PIXEL_ID: ""
};
