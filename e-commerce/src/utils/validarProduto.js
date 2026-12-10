/**
 * Valida um produto antes de salvar (sem React, para dar para testar na fase 8).
 *
 * Recebe o produto já convertido (preco e de como número, tamanhos como lista)
 * e a lista de produtos cadastrados, para checar nome duplicado.
 *
 * @param {Object} produto - produto montado a partir do formulário
 * @param {Array} produtos - produtos já cadastrados
 * @returns {string} mensagem de erro, ou "" se estiver tudo certo
 */
export function validarProduto(produto, produtos) {
  if (!produto.nome || produto.nome.trim() === "") {
    return "Informe o nome do produto.";
  }

  if (!(produto.preco > 0)) {
    return "O preço precisa ser maior que zero.";
  }

  // O preço antigo é opcional, mas se vier tem que ser maior que o preço atual.
  if (produto.de && produto.de <= produto.preco) {
    return "O preço antigo precisa ser maior que o preço.";
  }

  if (produto.tamanhos.length === 0) {
    return "Informe pelo menos um tamanho.";
  }

  // Ignora o próprio produto (quando está editando ele mesmo).
  const nome = produto.nome.trim().toLowerCase();
  const duplicado = produtos.some(
    (p) => p.id !== produto.id && p.nome.trim().toLowerCase() === nome,
  );
  if (duplicado) {
    return "Já existe um produto com esse nome.";
  }

  return "";
}
