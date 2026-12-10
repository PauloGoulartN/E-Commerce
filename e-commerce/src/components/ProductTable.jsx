import { useState } from "react";
import { formatBRL } from "../utils/format";

/**
 * Tabela do estoque (painel admin), com Editar e Remover por linha.
 *
 * Props:
 *  - produtos:   lista de produtos (mesmo formato de data/produtos.js)
 *  - carregando: true enquanto o useProdutos busca a lista
 *  - aoEditar:   recebe o produto clicado em "Editar"
 *  - aoRemover:  recebe o produto clicado em "Remover"
 */
export default function ProductTable({ produtos, carregando, aoEditar, aoRemover }) {
  const [busca, setBusca] = useState("");

  const textoBusca = busca.trim().toLowerCase();
  const visiveis = produtos.filter((p) => p.nome.toLowerCase().includes(textoBusca));

  let contador = `${visiveis.length} ${visiveis.length === 1 ? "produto cadastrado" : "produtos cadastrados"}`;
  if (carregando) contador = "Carregando...";

  return (
    <section className="panel" aria-labelledby="estoque-titulo">
      <div className="panel__head">
        <div>
          <h2 className="panel__title" id="estoque-titulo">Estoque</h2>
          <p className="panel__count">{contador}</p>
        </div>
        <div className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><line x1="16" y1="16" x2="21" y2="21" /></svg>
          <label className="sr-only" htmlFor="busca-estoque">Buscar no estoque</label>
          <input
            id="busca-estoque"
            type="search"
            placeholder="Buscar no estoque"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Foto</th>
              <th scope="col">Produto</th>
              <th scope="col">Gênero</th>
              <th scope="col">Tamanhos</th>
              <th scope="col">Preço</th>
              <th scope="col"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody>
            {visiveis.map((p) => (
              <tr key={p.id}>
                <td><img className="table__thumb" src={p.img1} alt="" /></td>
                <td>
                  <p className="table__name">{p.nome}</p>
                  <p className="table__meta">{p.meta}</p>
                </td>
                <td><span className="badge">{p.genero}</span></td>
                <td className="table__sizes">
                  {p.tamanhos.map((s) => (typeof s === "string" ? s : s.t)).join(", ")}
                </td>
                <td>
                  {formatBRL(p.preco)}
                  {p.de && <s className="table__old">{formatBRL(p.de)}</s>}
                </td>
                <td>
                  <div className="table__actions">
                    <button type="button" className="link-btn" onClick={() => aoEditar(p)}>Editar</button>
                    <button type="button" className="link-btn link-btn--danger" onClick={() => aoRemover(p)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
