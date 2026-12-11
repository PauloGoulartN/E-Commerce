import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatBRL } from "../utils/format";
import { useCarrinho } from "../context/carrinhoContext";
import { criarPagamento } from "../utils/pagamentos";
import { useAuth } from "../context/authContext";
import { criarPedido } from "../services/db";

/**
 * Resumo da sacola: valores, forma de pagamento e ações.
 *
 * Props:
 *  - subtotal, frete, total: números em reais
 */
export default function CartSummary({ subtotal = 0, frete = 0, total = 0 }) {
  const { itens, esvaziar } = useCarrinho();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [formaPagamento, setFormaPagamento] = useState("pix");
  const [erro, setErro] = useState("");

  function esvaziarSacola() {
    if (window.confirm("Tem certeza que quer tirar todos os produtos da sacola?")) {
      esvaziar();
    }
  }

  /** Confere a sacola, simula o pagamento, grava o pedido no banco e volta para a loja. */
  async function finalizarCompra() {
    if (itens.length === 0) {
      setErro("Sua sacola está vazia.");
      return;
    }

    // Cada forma de pagamento responde do seu jeito ao mesmo método processar().
    const pagamento = criarPagamento(formaPagamento);
    const mensagem = pagamento.processar(total);

    // Grava o pedido e os itens no banco. Sem login, o pedido fica sem usuário.
    let numeroPedido;
    try {
      numeroPedido = await criarPedido(
        { usuarioId: usuario ? usuario.id : null, formaPagamento, frete, total },
        itens,
      );
    } catch {
      setErro("Não foi possível registrar o pedido. Tente de novo.");
      return;
    }

    window.alert(`Pedido nº ${numeroPedido} registrado.\nPagamento simulado: ${mensagem}\nObrigado por comprar na FORJA!`);
    esvaziar();
    navigate("/");
  }

  return (
    <aside className="cart-summary" aria-labelledby="resumo-titulo">
      <h2 className="cart-summary__title" id="resumo-titulo">Resumo</h2>

      <dl className="cart-summary__rows">
        <div><dt>Subtotal</dt><dd>{formatBRL(subtotal)}</dd></div>
        <div><dt>Frete</dt><dd>{frete === 0 ? "Grátis" : formatBRL(frete)}</dd></div>
        <div className="cart-summary__total"><dt>Total</dt><dd>{formatBRL(total)}</dd></div>
      </dl>

      <div className="field">
        <label htmlFor="pagamento">Forma de pagamento (simulação)</label>
        <select
          id="pagamento"
          name="pagamento"
          value={formaPagamento}
          onChange={(e) => setFormaPagamento(e.target.value)}
        >
          <option value="pix">Pix (aprovação imediata)</option>
          <option value="cartao">Cartão de crédito (até 10x)</option>
          <option value="debito">Cartão de débito (à vista)</option>
          <option value="boleto">Boleto bancário</option>
        </select>
      </div>

      <p className="form-msg form-msg--erro" role="alert">{erro}</p>

      <button type="button" className="btn btn--accent btn--block" onClick={finalizarCompra}>
        Finalizar compra
      </button>

      <div className="cart-summary__actions">
        <button type="button" className="link-btn link-btn--danger" onClick={esvaziarSacola}>
          Esvaziar sacola
        </button>
        <a href="/#produtos" className="link-btn">Continuar comprando</a>
      </div>
    </aside>
  );
}
