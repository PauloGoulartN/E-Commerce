import { useId, useState } from "react";
import { formatBRL } from "../utils/format";
import { useCarrinho } from "../context/carrinhoContext";
import { rotuloTamanho } from "../utils/tamanhos";

export default function ProductCard({ produto, mostrarToast }) {
  const { nome, nota, meta, preco, de, tag, img1, img2, tamanhos = [] } = produto;
  const { adicionar } = useCarrinho();

  const painelId = useId();
  const [aberto, setAberto] = useState(false);
  const [tamanho, setTamanho] = useState(null);
  const [favorito, setFavorito] = useState(false);
  const podeAdicionar = tamanhos.some((opcao) =>
    typeof opcao === "string" ? opcao === tamanho : opcao.t === tamanho && !opcao.esgotado,
  );
  const controlePainel = {
    type: "button",
    "aria-expanded": aberto,
    "aria-controls": painelId,
    onClick: () => setAberto((atual) => !atual),
  };

  function adicionarNaSacola() {
    if (!podeAdicionar) return;
    adicionar(produto, tamanho);
    mostrarToast?.(`${nome} · tam. ${rotuloTamanho(tamanho, tamanhos)} adicionado`);
  }

  return (
    <article className="card">
      <div className="card__media">
        <button {...controlePainel} className="card__photo" tabIndex={-1} aria-label={nome}>
          <img className="card__img" src={img1} alt="" loading="lazy" />
          {img2 && <img className="card__img card__img--second" src={img2} alt="" loading="lazy" />}
        </button>

        {tag && <span className={`card__tag${tag === "Novo" ? " card__tag--new" : ""}`}>{tag}</span>}

        <button
          type="button"
          className="card__wish"
          aria-label={`Favoritar ${nome}`}
          aria-pressed={favorito}
          onClick={() => setFavorito(!favorito)}
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-9-8.6A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 4.9C19 15.6 12 20 12 20z" />
          </svg>
        </button>
      </div>

      <div className="card__info">
        <div className="card__top">
          <h3 className="card__title"><button {...controlePainel}>{nome}</button></h3>
          {nota && <span className="card__rating">★ {nota.toFixed(1)}</span>}
        </div>
        <p className="card__meta">{meta}</p>
        <p className="card__price">
          {formatBRL(preco)}
          {de && <s>{formatBRL(de)}</s>}
        </p>
        <button {...controlePainel} className="btn btn--ghost btn--block card__choose">
          {aberto ? "Ocultar tamanhos" : "Escolher tamanho"}
        </button>

        <div className="card__purchase" id={painelId} hidden={!aberto}>
          {tamanhos.length > 0 ? (
            <fieldset className="card__sizes">
              <legend>Tamanho</legend>
              <div className="sizes">
                {tamanhos.map((opcao) => {
                  const valor = typeof opcao === "string" ? opcao : opcao.t;
                  const esgotado = typeof opcao !== "string" && opcao.esgotado;
                  const rotulo = rotuloTamanho(valor, tamanhos);

                  return (
                    <label className="size-option" key={valor}>
                      <input
                        className="sr-only"
                        type="radio"
                        name={painelId}
                        value={valor}
                        checked={tamanho === valor}
                        disabled={esgotado}
                        aria-label={esgotado ? `${rotulo} (esgotado)` : rotulo}
                        onChange={() => setTamanho(valor)}
                      />
                      <span className="size">{rotulo}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : (
            <p>Sem tamanhos disponíveis.</p>
          )}
          <button
            type="button"
            className="btn btn--dark btn--block card__add"
            disabled={!podeAdicionar}
            onClick={adicionarNaSacola}
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
