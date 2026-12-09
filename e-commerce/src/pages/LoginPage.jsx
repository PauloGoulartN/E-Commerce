import { Link } from "react-router-dom";
import Header from "../components/Header";

/**
 * Login do cliente.
 * A mensagem de erro/sucesso vai no <p className="form-msg">:
 *   "form-msg--erro" (vermelho) ou "form-msg--ok" (verde).
 */
export default function LoginPage() {
  return (
    <>
      <Header solid />

      <main className="auth">
        <div className="auth__media">
          <img src="/img/cat-forca.jpg" alt="" />
          <p className="auth__quote">Bem-vindo<br />de volta</p>
        </div>

        <div className="auth__panel">
          <form className="auth__box" id="form-login">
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

            <p className="form-msg form-msg--erro" role="alert"></p>

            <button type="submit" className="btn btn--dark btn--block">Entrar</button>

            <div className="auth__alt">
              <Link to="/">← Voltar para a loja</Link>
              <Link to="/admin">Acesso administrativo</Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
