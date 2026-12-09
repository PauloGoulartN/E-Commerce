export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter__inner">
        <h2 className="newsletter__title">Ganhe 10% na primeira compra</h2>
        <p className="newsletter__text">Lançamentos, liquidações e treinos no seu e-mail. Sem spam.</p>
        <form className="newsletter__form">
          <label className="sr-only" htmlFor="email">Seu e-mail</label>
          <input id="email" name="email" type="email" placeholder="seu@email.com" required />
          <button type="submit" className="btn btn--accent">Quero o cupom</button>
        </form>
        {/* Mensagem de retorno do formulário */}
        <p className="newsletter__msg" role="status"></p>
      </div>
    </section>
  );
}
