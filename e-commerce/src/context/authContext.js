import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

/**
 * Hook para saber quem está logado:
 * const { usuario, entrar, sair } = useAuth();
 * usuario é null (ninguém logado) ou { nome, email, perfil: "cliente" | "admin" }.
 */
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  }
  return contexto;
}
