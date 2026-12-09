export default function Hero() {
  return (
    <section className="hero" id="hero">
      <img className="hero__img" src="/img/hero.jpg" alt="Atleta segurando a barra no rack de agachamento" />
      <div className="hero__content">
        <p className="eyebrow">Coleção Inverno 26</p>
        <h1 className="hero__title">Feito para o<br />próximo treino</h1>
        <p className="hero__text">
          Tecidos que respiram, costuras que aguentam e um caimento que não sai do lugar.
          Até 50% OFF por tempo limitado.
        </p>
        <div className="hero__ctas">
          <a href="#produtos" className="btn btn--light">Comprar feminino</a>
          <a href="#produtos" className="btn btn--outline">Comprar masculino</a>
        </div>
      </div>
    </section>
  );
}
