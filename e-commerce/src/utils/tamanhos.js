export function rotuloTamanho(tamanho, opcoes = []) {
  // O catálogo antigo usa XGG. Mantém o valor gravado na sacola e nos pedidos.
  const temXG = opcoes.some((opcao) => (typeof opcao === "string" ? opcao : opcao.t) === "XG");
  return tamanho === "XGG" && !temXG ? "XG" : tamanho;
}
