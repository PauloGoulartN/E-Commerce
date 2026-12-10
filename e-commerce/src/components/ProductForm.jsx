import { useState } from "react";
import { validarProduto } from "../utils/validarProduto";

/** Nome do tamanho: "M" ou { t: "M", esgotado: true } → "M". */
function nomeDoTamanho(s) {
  return typeof s === "string" ? s : s.t;
}

/**
 * Formulário de cadastro/edição de produto (painel admin).
 * Os campos têm "name" igual às chaves de data/produtos.js.
 * Mensagens vão no <p className="form-msg">: "form-msg--erro" ou "form-msg--ok".
 *
 * Props:
 *  - produtos:        lista atual (para checar nome duplicado)
 *  - produtoEmEdicao: produto sendo editado, ou null quando é cadastro novo
 *  - aoSalvar:        recebe o produto pronto para gravar
 *  - aoCancelar:      sai do modo de edição
 */
export default function ProductForm({ produtos, produtoEmEdicao, aoSalvar, aoCancelar }) {
  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });
  const editando = produtoEmEdicao !== null;

  /** Lê o formulário, converte os campos para o formato do produto, valida e salva. */
  async function enviar(evento) {
    evento.preventDefault();
    const form = evento.target;
    const dados = Object.fromEntries(new FormData(form));

    // "P, M, G" → ["P", "M", "G"] (sem espaços e sem itens vazios)
    const listaTamanhos = dados.tamanhos
      .split(",")
      .map((t) => t.trim().toUpperCase())
      .filter((t) => t !== "");

    // Na edição, mantém como esgotado o tamanho que já estava esgotado.
    const antigos = editando ? produtoEmEdicao.tamanhos : [];
    const tamanhos = listaTamanhos.map((t) => {
      const estavaEsgotado = antigos.some((s) => typeof s !== "string" && s.t === t && s.esgotado);
      return estavaEsgotado ? { t, esgotado: true } : t;
    });

    const produto = {
      ...produtoEmEdicao, // na edição, mantém o que o formulário não tem (id, nota)
      id: editando ? produtoEmEdicao.id : String(Date.now()),
      nome: dados.nome.trim(),
      meta: dados.meta.trim(),
      genero: dados.genero,
      tag: dados.tag.trim(),
      preco: Number(dados.preco),
      de: dados.de ? Number(dados.de) : null,
      tamanhos,
      img1: dados.img1.trim(),
      img2: dados.img2.trim() || dados.img1.trim(), // sem 2ª foto, repete a 1ª
    };

    const erro = validarProduto(produto, produtos);
    if (erro) {
      setMensagem({ texto: erro, tipo: "erro" });
      return;
    }

    await aoSalvar(produto);

    if (editando) {
      aoCancelar(); // volta para o modo de cadastro
    } else {
      form.reset(); // (o reset chama limpar(), por isso a mensagem vem depois)
    }

    setMensagem({ texto: editando ? "Produto atualizado" : "Produto cadastrado", tipo: "ok" });
  }

  function limpar() {
    setMensagem({ texto: "", tipo: "" });
    if (editando) aoCancelar();
  }

  // Valores iniciais dos campos (vazios no cadastro, do produto na edição).
  const p = produtoEmEdicao || {};

  return (
    <section className="panel" aria-labelledby="form-produto-titulo">
      <div className="panel__head">
        <h2 className="panel__title" id="form-produto-titulo">
          {editando ? "Editar produto" : "Cadastrar produto"}
        </h2>
      </div>

      {/* A key muda ao trocar de produto: o React recria o form com os novos valores. */}
      <form
        className="product-form"
        id="form-produto"
        key={editando ? produtoEmEdicao.id : "novo"}
        onSubmit={enviar}
        onReset={limpar}
      >
        <div className="field">
          <label htmlFor="produto-nome">Nome</label>
          <input id="produto-nome" name="nome" type="text" placeholder="Ex.: Regata Lift Power" required defaultValue={p.nome} />
        </div>

        <div className="field">
          <label htmlFor="produto-meta">Descrição curta</label>
          <input id="produto-meta" name="meta" type="text" placeholder="Ex.: Slim · Grafite" required defaultValue={p.meta} />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="produto-genero">Gênero</label>
            <select id="produto-genero" name="genero" defaultValue={p.genero || "feminino"}>
              <option value="feminino">Feminino</option>
              <option value="masculino">Masculino</option>
              <option value="unissex">Unissex</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="produto-tag">Etiqueta</label>
            <input id="produto-tag" name="tag" type="text" placeholder="Ex.: Novo, 30% OFF" defaultValue={p.tag} />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="produto-preco">Preço (R$)</label>
            <input id="produto-preco" name="preco" type="number" min="0" step="0.01" placeholder="79,90" required defaultValue={p.preco} />
          </div>
          <div className="field">
            <label htmlFor="produto-de">Preço antigo (R$)</label>
            <input id="produto-de" name="de" type="number" min="0" step="0.01" placeholder="Opcional" defaultValue={p.de ?? ""} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="produto-tamanhos">Tamanhos</label>
          <input
            id="produto-tamanhos"
            name="tamanhos"
            type="text"
            placeholder="PP, P, M, G, GG"
            required
            defaultValue={p.tamanhos ? p.tamanhos.map(nomeDoTamanho).join(", ") : ""}
          />
          <span className="field__hint">Separe por vírgula.</span>
        </div>

        <div className="field">
          <label htmlFor="produto-img1">Imagem principal</label>
          <input id="produto-img1" name="img1" type="text" placeholder="/img/p1-a.jpg" required defaultValue={p.img1} />
        </div>

        <div className="field">
          <label htmlFor="produto-img2">Imagem secundária</label>
          <input id="produto-img2" name="img2" type="text" placeholder="/img/p1-b.jpg" defaultValue={p.img2} />
        </div>

        <p className={`form-msg${mensagem.tipo ? ` form-msg--${mensagem.tipo}` : ""}`} role="status">
          {mensagem.texto}
        </p>

        <div className="product-form__actions">
          <button type="reset" className="btn btn--ghost">Limpar</button>
          <button type="submit" className="btn btn--dark">{editando ? "Salvar alterações" : "Salvar produto"}</button>
        </div>
      </form>
    </section>
  );
}
