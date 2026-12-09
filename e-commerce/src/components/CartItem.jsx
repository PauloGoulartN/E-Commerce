import { formatBRL } from "../utils/format";

/**
 * Uma linha da sacola.
 *
 * Props:
 *  - produto:    objeto do produto (data/produtos.js)
 *  - tamanho:    tamanho escolhido
 *  - quantidade: quantidade na sacola
 */
export default function CartItem({ produto, tamanho, quantidade }) {
  const { nome, meta, preco, img1 } = produto;

  return (
    <li className="cart-item">
      <img className="cart-item__img" src={img1} alt={nome} />

      <div>
        <h3 className="cart-item__name">{nome}</h3>
        <p className="cart-item__meta">{meta} · Tam. {tamanho}</p>
        <p className="cart-item__price">{formatBRL(preco)}</p>
      </div>

      <div className="cart-item__side">
        <div className="qty">
          <button type="button" aria-label={`Diminuir quantidade de ${nome}`}>−</button>
          <span className="qty__value" aria-live="polite">{quantidade}</span>
          <button type="button" aria-label={`Aumentar quantidade de ${nome}`}>+</button>
        </div>

        <button type="button" className="link-btn link-btn--danger">Remover</button>
      </div>
    </li>
  );
}
