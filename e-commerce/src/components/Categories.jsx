export default function Categories({ categorias }) {
  return (
    <section className="section section--flush-top" id="categorias">
      <div className="section__head">
        <h2 className="section__title">Compre por treino</h2>
      </div>
      <div className="cats">
        {categorias.map((c) => (
          <a key={c.nome} href="#produtos" className="cat">
            <img src={c.img} alt={c.alt} loading="lazy" />
            <span className="cat__label">{c.nome}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
