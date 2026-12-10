import Header from "../components/Header";
import Footer from "../components/Footer";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import CartEmpty from "../components/CartEmpty";
import { useCarrinho } from "../context/carrinhoContext";
import { calcularSubtotal, calcularFrete, contarItens } from "../utils/carrinho";

/** Sacola de compras. Use <CartEmpty /> quando não houver itens. */
export default function CartPage() {
  const { itens } = useCarrinho();

  const quantidade = contarItens(itens);
  const subtotal = calcularSubtotal(itens);
  const frete = calcularFrete(subtotal);
  const total = subtotal + frete;

  return (
    <>
      <Header solid />

      <main className="page">
        <div className="page__head">
          <h1 className="page__title">Sacola</h1>
          <p className="page__sub">{quantidade} {quantidade === 1 ? "produto" : "produtos"}</p>
        </div>

        {itens.length === 0 ? (
          <CartEmpty />
        ) : (
          <div className="cart">
            <ul className="cart__list">
              {itens.map((item) => (
                <CartItem
                  key={`${item.produto.id}-${item.tamanho}`}
                  produto={item.produto}
                  tamanho={item.tamanho}
                  quantidade={item.quantidade}
                />
              ))}
            </ul>

            <CartSummary subtotal={subtotal} frete={frete} total={total} />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
