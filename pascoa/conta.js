// A conta do ovo, separada da tela para poder ser testada (node ../confere.js).
// Todos os valores por ovo. lucro e taxa são porcentagem do PREÇO DE VENDA.
function conta(v) {
  const choc = v.chocPreco / v.chocGramas * v.ovoGramas, rech = v.rechCusto / v.rechRende;
  const ingr = choc + rech, extra = ingr * v.extra / 100, trab = v.minutos / 60 * v.hora;
  const custo = ingr + extra + v.emb + trab, livre = 1 - (v.taxa + v.lucro) / 100;
  if (!(livre >= 0.05) || !isFinite(custo)) return null;
  const exato = custo / livre, preco = Math.ceil(exato - 1e-9), taxa = preco * v.taxa / 100;  // arredonda para o real de cima
  const r = { ingr, extra, emb: v.emb, trab, custo, exato, preco, taxa, lucro: preco - custo - taxa, minimo: custo / (1 - v.taxa / 100) };
  if (v.hoje > 0) {
    r.sobra = v.hoje * (1 - v.taxa / 100) - ingr - extra - v.emb;       // o que fica para pagar o tempo dela
    r.porHora = v.minutos > 0 ? r.sobra / (v.minutos / 60) : null;
  }
  return r;
}
// "1.234,56", "12,5" e "12.5" viram número; vazio ou letra vira NaN
function numero(t) {
  t = String(t).replace(/[R$\s%]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^\d+(\.\d*)?$|^\.\d+$/.test(t) ? Number(t) : NaN;
}
if (typeof module !== 'undefined') module.exports = { conta, numero };
