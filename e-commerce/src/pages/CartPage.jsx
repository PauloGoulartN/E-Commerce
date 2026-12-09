import Header from "../components/Header";
import Footer from "../components/Footer";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import CartEmpty from "../components/CartEmpty";
import { PRODUTOS } from "../data/produtos";

// Itens de EXEMPLO, só para visualizar o layout.
// Substitua pelos itens reais da sacola.
const ITENS_EXEMPLO = [
  { produto: PRODUTOS[0], tamanho: "M", quantidade: 1 },
  { produto: PRODUTOS[3], tamanho: "G", quantidade: 2 },
  { produto: PRODUTOS[4], tamanho: "P", quantidade: 1 },
];

/** Sacola de compras. Use <CartEmpty /> quando não houver itens. */
export default function CartPage() {
  const itens = ITENS_EXEMPLO;

  return (
    <>
      <Header solid />

      <main className="page">
        <div className="page__head">
          <h1 className="page__title">Sacola</h1>
          <p className="page__sub">{itens.length} produtos</p>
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

            <CartSummary subtotal={0} frete={0} total={0} />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
