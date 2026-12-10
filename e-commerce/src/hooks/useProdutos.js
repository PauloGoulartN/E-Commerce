import { useEffect, useState } from "react";
import * as db from "../services/db";

/**
 * Hook usado pela vitrine e pelo admin.
 * Os produtos vêm do banco (IndexedDB), então o que o admin cadastra aparece na loja.
 * @returns {{produtos: Array, carregando: boolean, erro: string|null,
 *            salvarProduto: Function, removerProduto: Function}}
 */
export function useProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    db.listarProdutos()
      .then((lista) => setProdutos(lista))
      .catch(() => setErro("Não foi possível carregar os produtos."))
      .finally(() => setCarregando(false));
  }, []);

  /** Cadastra (id novo) ou atualiza (id que já existe) e recarrega a lista. */
  async function salvarProduto(produto) {
    await db.salvarProduto(produto);
    setProdutos(await db.listarProdutos());
  }

  /** Remove do banco e recarrega a lista. */
  async function removerProduto(id) {
    await db.removerProduto(id);
    setProdutos(await db.listarProdutos());
  }

  return { produtos, carregando, erro, salvarProduto, removerProduto };
}
