import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useAuth } from "../context/authContext";

const SENHA_MINIMA = 6;

/**
 * Login do cliente.
 * A mensagem de erro/sucesso vai no <p className="form-msg">:
 *   "form-msg--erro" (vermelho) ou "form-msg--ok" (verde).
 */
export default function LoginPage() {
  const { usuario, entrar, sair } = useAuth();
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function enviar(evento) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.target));
    const email = dados.email.trim().toLowerCase();
    const senha = dados.senha;

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErro("Digite um e-mail válido.");
      return;
    }

    if (senha.length < SENHA_MINIMA) {
      setErro(`A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`);
      return;
    }

    try {
      const logado = await entrar(email, senha);
      // Admin vai para o painel; cliente volta para a loja.
      navigate(logado.perfil === "admin" ? "/admin" : "/");
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <>
      <Header solid />

      <main className="auth">
        <div className="auth__media">
          <img src="/img/cat-forca.jpg" alt="" />
          <p className="auth__quote">Bem-vindo<br />de volta</p>
        </div>

        <div className="auth__panel">
          {usuario ? (
            // Já está logado: mostra quem é e permite sair.
            <div className="auth__box">
              <div>
                <p className="eyebrow eyebrow--dark">Minha conta</p>
                <h1 className="page__title">Olá, {usuario.nome}</h1>
              </div>
              <p>Você entrou com <strong>{usuario.email}</strong>.</p>

              <button type="button" className="btn btn--dark btn--block" onClick={sair}>Sair</button>

              <div className="auth__alt">
                <Link to="/">← Voltar para a loja</Link>
                {usuario.perfil === "admin" && <Link to="/admin">Painel administrativo</Link>}
              </div>
            </div>
          ) : (
            <form className="auth__box" id="form-login" onSubmit={enviar}>
              <div>
                <p className="eyebrow eyebrow--dark">Minha conta</p>
                <h1 className="page__title">Entrar</h1>
              </div>

              <div className="field">
                <label htmlFor="login-email">E-mail</label>
                <input id="login-email" name="email" type="email" placeholder="seu@email.com" autoComplete="email" required />
              </div>

              <div className="field">
                <label htmlFor="login-senha">Senha</label>
                <input id="login-senha" name="senha" type="password" placeholder="••••••••" autoComplete="current-password" required />
              </div>

              <p className="form-msg form-msg--erro" role="alert">{erro}</p>

              <button type="submit" className="btn btn--dark btn--block">Entrar</button>

              <div className="auth__alt">
                <Link to="/">← Voltar para a loja</Link>
                <Link to="/admin">Acesso administrativo</Link>
              </div>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
