import { useState } from "react";

/** Formulário de e-mail para o cupom: valida o e-mail e mostra a resposta na tela. */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviar(evento) {
    evento.preventDefault(); // não recarrega a página

    // Validação simples: algo@algo.algo
    const emailValido = /^\S+@\S+\.\S+$/.test(email);

    if (!emailValido) {
      setMensagem("Digite um e-mail válido.");
      return;
    }

    setMensagem(`Pronto! O cupom foi enviado para ${email}.`);
    setEmail(""); // limpa o campo
  }

  return (
    <section className="newsletter">
      <div className="newsletter__inner">
        <h2 className="newsletter__title">Ganhe 10% na primeira compra</h2>
        <p className="newsletter__text">Lançamentos, liquidações e treinos no seu e-mail. Sem spam.</p>
        <form className="newsletter__form" onSubmit={enviar}>
          <label className="sr-only" htmlFor="email">Seu e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="seu@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="btn btn--accent">Quero o cupom</button>
        </form>
        {/* Mensagem de retorno do formulário */}
        <p className="newsletter__msg" role="status">{mensagem}</p>
      </div>
    </section>
  );
}
