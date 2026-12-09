/** Estado vazio da sacola. */
export default function CartEmpty() {
  return (
    <div className="cart-empty">
      <h2 className="section__title">Sua sacola está vazia</h2>
      <p>Escolha um tamanho na vitrine para adicionar produtos.</p>
      <a href="/#produtos" className="btn btn--dark">Ver produtos</a>
    </div>
  );
}
