// Contador anônimo lido no painel do dono: CNH, Super Manual, Anotação e página da editora. Só soma números, nada da pessoa.
// Uso na página: <script defer src="/editora/visitas.js" data-ns="liberna-cnh"></script>
// Não substitui os contadores antigos dessas páginas (funil.py da CNH, plantao-de-estudo da enfermagem). Proteína e temperos têm o próprio.
import('/editora/faixa.js').catch(() => {});  // faixa "voltar à loja"; receitas e temperos chamam o faixa.js direto
(() => {
  const ns = document.currentScript.dataset.ns, busca = location.search, de = document.referrer;
  // Prévia local, aparelho que abriu o painel (localStorage.nossa) e link antigo que a raiz desvia para a CNH não contam.
  try { if (localStorage.nossa) return; } catch (e) {}
  if (!location.hostname.endsWith('edicoesliberna.com.br') || window.saindo) return;
  // TikTok: o navegador de dentro do aplicativo não diz de onde veio, mas se identifica no userAgent.
  const origem = /[?&](o=(ig|dest|seg)\b|src=ig-)/.test(busca) ? 'ig' : /[?&]o=zap\b/.test(busca) ? 'zap' : /[?&]o=tt\b/.test(busca) ? 'tt' : /[?&]o=yt\b/.test(busca) ? 'yt' : /[?&](o=(fb|ad)\b|utm_source=meta|src=ad-meta)/.test(busca) ? 'fb'
    : /tiktok|ttclid|musical_ly|bytedance|trill_/i.test(de + busca + navigator.userAgent) ? 'tt' : /youtu/i.test(de + busca) ? 'yt'
    : /instagram/i.test(de) ? 'ig' : /facebook|fb\.|fbclid/i.test(de + busca) ? 'fb' : 'org';
  const soma = k => fetch(`https://abacus.jasoncameron.dev/hit/${ns}/${k}`, { keepalive: true, mode: 'no-cors' }).catch(() => {});
  const conta = k => { soma(k); soma(k + '-' + new Date(Date.now() - 4 * 36e5).toISOString().slice(0, 10)); };  // dia na hora de MS
  let min; const online = () => { const m = Math.floor(Date.now() / 6e4); if (document.hidden || m === min) return; min = m; soma('on-' + m); soma(`on-${origem}-${m}`); };
  online(); setInterval(online, 3e4); document.addEventListener('visibilitychange', online);
  conta(origem + '-pagina');
  let seg = 0; soma('tempo-0');
  setInterval(() => { if (document.hidden) return; seg++; if ([10, 20, 40, 60, 120].includes(seg)) soma('tempo-' + seg); }, 1000);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a) return;
    const loja = ns === 'liberna-editora', l = a.dataset?.l;  // data-l = produto do botão da loja
    if (a.hostname === 'pay.hotmart.com') { conta(origem + '-compra'); if (loja && l) conta('compra-' + l); return; }
    const livro = loja && (l || a.origin === location.origin && a.pathname.match(/^\/(.+)\/$/)?.[1].replace('/', '-'));  // /enfermagem/banco/ vira livro-enfermagem-banco
    if (livro) { conta(origem + '-livro'); conta('livro-' + livro); }
  }, true);
})();
