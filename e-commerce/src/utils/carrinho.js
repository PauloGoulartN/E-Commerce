/*
 * Funções puras do carrinho: recebem a lista de itens e devolvem uma lista NOVA,
 * sem alterar a original e sem usar React. Assim dá para testar (fase 8).
 *
 * Formato de um item: { produto, tamanho, quantidade }
 */

export const FRETE_GRATIS_ACIMA_DE = 299;
export const FRETE_FIXO = 24.9;

/** Verifica se o item é do mesmo produto e do mesmo tamanho. */
function mesmoItem(item, id, tamanho) {
  return item.produto.id === id && item.tamanho === tamanho;
}

/** Se o produto já está na sacola com o mesmo tamanho, soma 1; senão, cria o item. */
export function adicionarItem(itens, produto, tamanho) {
  const existe = itens.some((item) => mesmoItem(item, produto.id, tamanho));

  if (existe) {
    return itens.map((item) =>
      mesmoItem(item, produto.id, tamanho)
        ? { ...item, quantidade: item.quantidade + 1 }
        : item,
    );
  }

  return [...itens, { produto, tamanho, quantidade: 1 }];
}

/** Soma delta (+1 ou -1) na quantidade. Se chegar a 0, o item sai da sacola. */
export function alterarQuantidade(itens, id, tamanho, delta) {
  const atualizados = itens.map((item) =>
    mesmoItem(item, id, tamanho)
      ? { ...item, quantidade: item.quantidade + delta }
      : item,
  );

  return atualizados.filter((item) => item.quantidade > 0);
}

export function removerItem(itens, id, tamanho) {
  return itens.filter((item) => !mesmoItem(item, id, tamanho));
}

/** Soma de preço × quantidade de todos os itens. */
export function calcularSubtotal(itens) {
  return itens.reduce((soma, item) => soma + item.produto.preco * item.quantidade, 0);
}

/** Frete grátis acima de R$ 299 (regra do letreiro); abaixo disso, valor fixo. */
export function calcularFrete(subtotal) {
  if (subtotal === 0) return 0; // sacola vazia não paga frete
  if (subtotal > FRETE_GRATIS_ACIMA_DE) return 0;
  return FRETE_FIXO;
}

/** Total de peças na sacola (usado no contador do header). */
export function contarItens(itens) {
  return itens.reduce((soma, item) => soma + item.quantidade, 0);
}
