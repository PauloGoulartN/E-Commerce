import { createContext, useContext } from "react";

export const CarrinhoContext = createContext(null);

/**
 * Hook para qualquer componente acessar a sacola:
 * const { itens, adicionar } = useCarrinho();
 */
export function useCarrinho() {
  const contexto = useContext(CarrinhoContext);
  if (!contexto) {
    throw new Error("useCarrinho precisa estar dentro de <CarrinhoProvider>");
  }
  return contexto;
}
