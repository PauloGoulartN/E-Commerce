import { useEffect, useState } from "react";
import { PRODUTOS } from "../data/produtos";

const CHAVE_STORAGE = "forja-produtos";

/**
 * Busca a lista de produtos.
 * Por enquanto lê do localStorage (ou usa os produtos fixos de data/produtos.js).
 * Devolve uma Promise de propósito: na fase 7 o banco (IndexedDB) também é assíncrono,
 * então só o interior desta função vai mudar.
 */
function carregarProdutos() {
  return new Promise((resolve) => {
    const salvos = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    resolve(Array.isArray(salvos) ? salvos : PRODUTOS);
  });
}

function salvarNoStorage(lista) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
}

/**
 * Hook usado pela vitrine e pelo admin.
 * Retorna { produtos, carregando, erro, salvarProduto, removerProduto }.
 * Vitrine e admin leem o mesmo localStorage, então o que o admin cadastra aparece na loja.
 */
export function useProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    carregarProdutos()
      .then((lista) => setProdutos(lista))
      .catch(() => setErro("Não foi possível carregar os produtos."))
      .finally(() => setCarregando(false));
  }, []);

  /** Cadastra (id novo) ou atualiza (id que já existe). */
  async function salvarProduto(produto) {
    const existe = produtos.some((p) => p.id === produto.id);

    const novaLista = existe
      ? produtos.map((p) => (p.id === produto.id ? produto : p))
      : [produto, ...produtos]; // o novo aparece primeiro

    setProdutos(novaLista);
    salvarNoStorage(novaLista);
  }

  async function removerProduto(id) {
    const novaLista = produtos.filter((p) => p.id !== id);
    setProdutos(novaLista);
    salvarNoStorage(novaLista);
  }

  return { produtos, carregando, erro, salvarProduto, removerProduto };
}
