import { useEffect, useState } from "react";
import { CarrinhoContext } from "./carrinhoContext";
import { adicionarItem, alterarQuantidade, removerItem } from "../utils/carrinho";

const CHAVE_STORAGE = "forja-sacola";

/** Lê a sacola salva no navegador, para não perder os itens ao recarregar a página. */
function carregarSacola() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

/**
 * Guarda a sacola num estado global e oferece as ações para o site inteiro.
 * É global porque o header (contador) e a página /carrinho usam os mesmos itens.
 */
export default function CarrinhoProvider({ children }) {
  // Passar a função (sem chamar) faz o React ler o localStorage só na primeira vez.
  const [itens, setItens] = useState(carregarSacola);

  // Toda vez que os itens mudam, salva no localStorage.
  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens));
  }, [itens]);

  const adicionar = (produto, tamanho) =>
    setItens((atual) => adicionarItem(atual, produto, tamanho));

  const aumentar = (id, tamanho) =>
    setItens((atual) => alterarQuantidade(atual, id, tamanho, 1));

  const diminuir = (id, tamanho) =>
    setItens((atual) => alterarQuantidade(atual, id, tamanho, -1));

  const remover = (id, tamanho) =>
    setItens((atual) => removerItem(atual, id, tamanho));

  const esvaziar = () => setItens([]);

  const valor = { itens, adicionar, aumentar, diminuir, remover, esvaziar };

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>;
}
