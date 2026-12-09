import ProductCard from "./ProductCard";

const FILTROS = [
  { id: "todos", label: "Tudo" },
  { id: "feminino", label: "Feminino" },
  { id: "masculino", label: "Masculino" },
];

/**
 * Vitrine com busca e filtro por gênero.
 * A aba ativa usa a classe "is-active" (+ aria-selected).
 */
export default function ProductGrid({ produtos }) {
  return (
    <section className="section" id="produtos">
      <div className="section__head">
        <div>
          <p className="eyebrow eyebrow--dark">Até 50% OFF</p>
          <h2 className="section__title">Mais vendidos</h2>
        </div>

        <div className="section__tools">
          <div className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><line x1="16" y1="16" x2="21" y2="21" /></svg>
            <label className="sr-only" htmlFor="busca">Buscar produtos</label>
            <input id="busca" type="search" placeholder="Buscar produtos" />
          </div>

          <div className="tabs" role="tablist" aria-label="Filtrar produtos">
            {FILTROS.map((f, i) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={i === 0}
                className={`tab${i === 0 ? " is-active" : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid">
        {produtos.map((p) => (
          <ProductCard key={p.id} produto={p} />
        ))}
      </div>

      {/* Mensagem para quando a busca/filtro não encontrar nada */}
      <p className="grid-empty" hidden>Nenhum produto encontrado.</p>

      <p className="hint">Passe o mouse na foto para ver outro ângulo e escolher o tamanho.</p>
    </section>
  );
}
