/** Props: aoMudarFiltro — "Ver a linha" leva à vitrine masculina (regatas e shorts). */
export default function Banner({ aoMudarFiltro }) {
  return (
    <section className="banner">
      <img className="banner__img" src="/img/banner.jpg" alt="Atleta no levantamento terra em ginásio escuro" loading="lazy" />
      <div className="banner__content">
        <p className="eyebrow">Linha Power</p>
        <h2 className="banner__title">O peso<br />não mente</h2>
        <p className="banner__text">
          Regatas e shorts com tecido de compressão leve, pensados para agachar, puxar e
          empurrar sem pensar na roupa.
        </p>
        <a href="#produtos" className="btn btn--light" onClick={() => aoMudarFiltro("masculino")}>Ver a linha</a>
      </div>
    </section>
  );
}
