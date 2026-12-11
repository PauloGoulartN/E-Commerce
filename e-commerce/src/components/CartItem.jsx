import { formatBRL } from "../utils/format";
import { useCarrinho } from "../context/carrinhoContext";
import { rotuloTamanho } from "../utils/tamanhos";

/**
 * Uma linha da sacola.
 *
 * Props:
 *  - produto:    objeto do produto (data/produtos.js)
 *  - tamanho:    tamanho escolhido
 *  - quantidade: quantidade na sacola
 */
export default function CartItem({ produto, tamanho, quantidade }) {
  const { id, nome, meta, preco, img1 } = produto;
  const { aumentar, diminuir, remover } = useCarrinho();

  return (
    <li className="cart-item">
      <img className="cart-item__img" src={img1} alt={nome} />

      <div>
        <h3 className="cart-item__name">{nome}</h3>
        <p className="cart-item__meta">{meta} · Tam. {rotuloTamanho(tamanho, produto.tamanhos)}</p>
        <p className="cart-item__meta">{formatBRL(preco)} cada</p>
        {/* Subtotal da linha: preço × quantidade */}
        <p className="cart-item__price">{formatBRL(preco * quantidade)}</p>
      </div>

      <div className="cart-item__side">
        <div className="qty">
          {/* Em 1 o "−" fica desabilitado: para tirar o item, use "Remover". */}
          <button
            type="button"
            aria-label={`Diminuir quantidade de ${nome}`}
            disabled={quantidade === 1}
            onClick={() => diminuir(id, tamanho)}
          >
            −
          </button>
          <span className="qty__value" aria-live="polite">{quantidade}</span>
          <button
            type="button"
            aria-label={`Aumentar quantidade de ${nome}`}
            onClick={() => aumentar(id, tamanho)}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="link-btn link-btn--danger"
          onClick={() => remover(id, tamanho)}
        >
          Remover
        </button>
      </div>
    </li>
  );
}
