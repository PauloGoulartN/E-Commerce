import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import * as db from "../services/db";

const CHAVE_STORAGE = "forja-usuario";

/**
 * Lê o usuário salvo, para continuar logado ao recarregar a página.
 * Login antigo sem id (de antes do banco) é descartado: sem id, o pedido ficaria sem dono.
 */
function carregarUsuario() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    return salvo && salvo.id ? salvo : null;
  } catch {
    return null;
  }
}

/**
 * Guarda quem está logado num estado global.
 * É global porque o header, o login e a rota do admin precisam da mesma informação.
 * As contas ficam no banco (IndexedDB); o localStorage só lembra quem está logado.
 */
export default function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(carregarUsuario);

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(usuario));
  }, [usuario]);

  /**
   * Faz o login no banco e devolve o usuário logado.
   * Senha errada → lança um erro com a mensagem para mostrar na tela.
   */
  async function entrar(email, senha) {
    const logado = await db.entrar(email, senha);
    setUsuario(logado);
    return logado;
  }

  function sair() {
    setUsuario(null);
  }

  const valor = { usuario, entrar, sair };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
