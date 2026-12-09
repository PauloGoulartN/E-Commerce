import { formatBRL } from "../utils/format";

/**
 * Card da vitrine.
 * Hover na foto (CSS puro): 2ª imagem aparece, etiqueta some e, depois de 0,5s,
 * o painel de tamanhos sobe.
 * Estados já estilizados no CSS:
 *  - aria-pressed="true" no .card__wish → coração preenchido
 *  - classe "size--added" no .size      → botão preto (ex.: mostrar "✓")
 */
export default function ProductCard({ produto }) {
  const { nome, nota, meta, preco, de, tag, img1, img2, tamanhos = [] } = produto;

  return (
    <article className="card">
      <div className="card__media">
        <a href="#" tabIndex={-1} aria-hidden="true">
          <img className="card__img" src={img1} alt={nome} loading="lazy" />
          <img className="card__img card__img--second" src={img2} alt="" loading="lazy" />
        </a>

        {tag && <span className={`card__tag${tag === "Novo" ? " card__tag--new" : ""}`}>{tag}</span>}

        <button className="card__wish" aria-label={`Favoritar ${nome}`} aria-pressed="false">
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-9-8.6A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 4.9C19 15.6 12 20 12 20z" />
          </svg>
        </button>

        <div className="quick-add">
          <div className="quick-add__inner">
            <p className="quick-add__label">Adição rápida <span>Selecione o tamanho</span></p>
            <ul className="sizes">
              {tamanhos.map((s) => {
                const t = typeof s === "string" ? s : s.t;
                const esgotado = typeof s !== "string" && s.esgotado;
                return (
                  <li key={t}>
                    <button
                      className={`size${esgotado ? " size--out" : ""}`}
                      disabled={esgotado}
                      aria-label={esgotado ? `${t} (esgotado)` : `Adicionar tamanho ${t}`}
                    >
                      {t}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="card__info">
        <div className="card__top">
          <h3 className="card__title"><a href="#">{nome}</a></h3>
          {nota && <span className="card__rating">★ {nota.toFixed(1)}</span>}
        </div>
        <p className="card__meta">{meta}</p>
        <p className="card__price">
          {formatBRL(preco)}
          {de && <s>{formatBRL(de)}</s>}
        </p>
      </div>
    </article>
  );
}
