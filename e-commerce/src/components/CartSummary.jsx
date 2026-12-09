import { formatBRL } from "../utils/format";

/**
 * Resumo da sacola: valores, forma de pagamento e ações.
 *
 * Props:
 *  - subtotal, frete, total: números em reais
 */
export default function CartSummary({ subtotal = 0, frete = 0, total = 0 }) {
  return (
    <aside className="cart-summary" aria-labelledby="resumo-titulo">
      <h2 className="cart-summary__title" id="resumo-titulo">Resumo</h2>

      <dl className="cart-summary__rows">
        <div><dt>Subtotal</dt><dd>{formatBRL(subtotal)}</dd></div>
        <div><dt>Frete</dt><dd>{frete === 0 ? "Grátis" : formatBRL(frete)}</dd></div>
        <div className="cart-summary__total"><dt>Total</dt><dd>{formatBRL(total)}</dd></div>
      </dl>

      <div className="field">
        <label htmlFor="pagamento">Forma de pagamento</label>
        <select id="pagamento" name="pagamento" defaultValue="pix">
          <option value="pix">PIX (aprovação imediata)</option>
          <option value="cartao">Cartão de crédito (até 10x)</option>
          <option value="boleto">Boleto bancário</option>
        </select>
      </div>

      <button type="button" className="btn btn--accent btn--block">Finalizar compra</button>

      <div className="cart-summary__actions">
        <button type="button" className="link-btn link-btn--danger">Esvaziar sacola</button>
        <a href="/#produtos" className="link-btn">Continuar comprando</a>
      </div>
    </aside>
  );
}
