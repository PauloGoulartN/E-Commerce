/**
 * Formulário de cadastro/edição de produto (painel admin).
 * Os campos têm "name" igual às chaves de data/produtos.js.
 * Mensagens vão no <p className="form-msg">: "form-msg--erro" ou "form-msg--ok".
 */
export default function ProductForm() {
  return (
    <section className="panel" aria-labelledby="form-produto-titulo">
      <div className="panel__head">
        <h2 className="panel__title" id="form-produto-titulo">Cadastrar produto</h2>
      </div>

      <form className="product-form" id="form-produto">
        <div className="field">
          <label htmlFor="produto-nome">Nome</label>
          <input id="produto-nome" name="nome" type="text" placeholder="Ex.: Regata Lift Power" required />
        </div>

        <div className="field">
          <label htmlFor="produto-meta">Descrição curta</label>
          <input id="produto-meta" name="meta" type="text" placeholder="Ex.: Slim · Grafite" required />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="produto-genero">Gênero</label>
            <select id="produto-genero" name="genero" defaultValue="feminino">
              <option value="feminino">Feminino</option>
              <option value="masculino">Masculino</option>
              <option value="unissex">Unissex</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="produto-tag">Etiqueta</label>
            <input id="produto-tag" name="tag" type="text" placeholder="Ex.: Novo, 30% OFF" />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="produto-preco">Preço (R$)</label>
            <input id="produto-preco" name="preco" type="number" min="0" step="0.01" placeholder="79,90" required />
          </div>
          <div className="field">
            <label htmlFor="produto-de">Preço antigo (R$)</label>
            <input id="produto-de" name="de" type="number" min="0" step="0.01" placeholder="Opcional" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="produto-tamanhos">Tamanhos</label>
          <input id="produto-tamanhos" name="tamanhos" type="text" placeholder="PP, P, M, G, GG" required />
          <span className="field__hint">Separe por vírgula.</span>
        </div>

        <div className="field">
          <label htmlFor="produto-img1">Imagem principal</label>
          <input id="produto-img1" name="img1" type="text" placeholder="/img/p1-a.jpg" required />
        </div>

        <div className="field">
          <label htmlFor="produto-img2">Imagem secundária</label>
          <input id="produto-img2" name="img2" type="text" placeholder="/img/p1-b.jpg" />
        </div>

        <p className="form-msg" role="status"></p>

        <div className="product-form__actions">
          <button type="reset" className="btn btn--ghost">Limpar</button>
          <button type="submit" className="btn btn--dark">Salvar produto</button>
        </div>
      </form>
    </section>
  );
}
