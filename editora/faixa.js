// Faixa "voltar à loja" no alto da página do produto. Só aparece para quem veio da loja (raiz do site): quem chega por anúncio, bio ou direct vê a página como sempre.
(() => {
  let r; try { r = new URL(document.referrer); } catch (e) { return; }
  if (r.origin !== location.origin || r.pathname !== '/') return;
  const A = 40, f = document.createElement('a'), t = document.querySelector('.topo');
  f.href = '/#catalogo'; f.id = 'faixa-loja'; f.textContent = '‹  Edições Liberna · ver todos os produtos';
  f.style.cssText = `display:flex;align-items:center;justify-content:center;height:${A}px;background:#081538;color:#fff;font:600 14px/1 Inter,system-ui,sans-serif;text-decoration:none;position:relative;z-index:41`;
  document.body.prepend(f);
  if (!t || getComputedStyle(t).position !== 'fixed') return;
  const desce = () => { t.style.top = Math.max(0, A - scrollY) + 'px'; };  // topo fixo (receitas e devocional): fica abaixo da faixa até ela sair da tela
  desce(); addEventListener('scroll', desce, { passive: true });
})();
