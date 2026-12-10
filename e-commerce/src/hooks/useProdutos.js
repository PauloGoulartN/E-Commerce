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

/**
 * Hook usado pela vitrine e pelo admin.
 * Retorna { produtos, carregando, erro }.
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

  return { produtos, carregando, erro };
}
