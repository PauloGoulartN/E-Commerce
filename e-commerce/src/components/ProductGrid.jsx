import { useState } from "react";
import ProductCard from "./ProductCard";

const FILTROS = [
  { id: "todos", label: "Tudo" },
  { id: "feminino", label: "Feminino" },
  { id: "masculino", label: "Masculino" },
];

/**
 * Vitrine com busca e filtro por gênero.
 * A aba ativa usa a classe "is-active" (+ aria-selected).
 *
 * Props:
 *  - produtos, carregando, erro: vindos do useProdutos
 *  - filtro / aoMudarFiltro: o filtro fica na HomePage porque o Hero,
 *    o Banner e o menu também mudam ele
 *  - mostrarToast: repassado para os cards
 */
export default function ProductGrid({ produtos, carregando, erro, filtro, aoMudarFiltro, mostrarToast }) {
  const [busca, setBusca] = useState("");

  // Filtro de abas + busca pelo nome, juntos.
  const textoBusca = busca.trim().toLowerCase();
  const visiveis = produtos.filter((p) => {
    const passaNoFiltro = filtro === "todos" || p.genero === filtro || p.genero === "unissex";
    const passaNaBusca = p.nome.toLowerCase().includes(textoBusca);
    return passaNoFiltro && passaNaBusca;
  });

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
            <input
              id="busca"
              type="search"
              placeholder="Buscar produtos"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <div className="tabs" role="tablist" aria-label="Filtrar produtos">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filtro === f.id}
                className={`tab${filtro === f.id ? " is-active" : ""}`}
                onClick={() => aoMudarFiltro(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {carregando && <p className="grid-empty">Carregando produtos...</p>}
      {erro && <p className="grid-empty">{erro}</p>}

      {!carregando && !erro && (
        <>
          <div className="grid">
            {visiveis.map((p) => (
              <ProductCard key={p.id} produto={p} mostrarToast={mostrarToast} />
            ))}
          </div>

          {/* Mensagem para quando a busca/filtro não encontrar nada */}
          <p className="grid-empty" hidden={visiveis.length > 0}>Nenhum produto encontrado.</p>
        </>
      )}

      <p className="hint">Passe o mouse na foto para ver outro ângulo e escolher o tamanho.</p>
    </section>
  );
}
