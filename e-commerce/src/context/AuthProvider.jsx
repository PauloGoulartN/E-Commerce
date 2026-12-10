import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";

const CHAVE_STORAGE = "forja-usuario";

// Credenciais do admin fixas por enquanto. Na fase 7 elas vão para o banco (IndexedDB).
const ADMIN = { nome: "Admin", email: "admin@forja.com", senha: "admin123" };

/** Lê o usuário salvo, para continuar logado ao recarregar a página. */
function carregarUsuario() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_STORAGE));
  } catch {
    return null;
  }
}

/**
 * Guarda quem está logado num estado global.
 * É global porque o header, o login e a rota do admin precisam da mesma informação.
 */
export default function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(carregarUsuario);

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(usuario));
  }, [usuario]);

  /**
   * Faz o login e devolve o usuário logado.
   * O e-mail do admin só entra com a senha certa; qualquer outro e-mail entra como cliente.
   * É async porque na fase 7 vai consultar o banco.
   */
  async function entrar(email, senha) {
    let logado;

    if (email === ADMIN.email) {
      if (senha !== ADMIN.senha) {
        throw new Error("Senha incorreta.");
      }
      logado = { nome: ADMIN.nome, email, perfil: "admin" };
    } else {
      // Cliente: usa a parte antes do @ como nome.
      logado = { nome: email.split("@")[0], email, perfil: "cliente" };
    }

    setUsuario(logado);
    return logado;
  }

  function sair() {
    setUsuario(null);
  }

  const valor = { usuario, entrar, sair };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
