import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import Toast from "../components/Toast";
import { useProdutos } from "../hooks/useProdutos";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../context/authContext";

/** Painel administrativo: cadastro e estoque de produtos. */
export default function AdminPage() {
  const { produtos, carregando, salvarProduto, removerProduto } = useProdutos();
  const { toast, mostrarToast } = useToast();
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function sairDoPainel() {
    sair();
    navigate("/login");
  }

  // Produto que está no formulário para edição (null = cadastrando um novo).
  const [produtoEmEdicao, setProdutoEmEdicao] = useState(null);

  function editar(produto) {
    setProdutoEmEdicao(produto);
    window.scrollTo({ top: 0, behavior: "smooth" }); // leva até o formulário
  }

  async function remover(produto) {
    if (!window.confirm(`Remover "${produto.nome}" do estoque?`)) return;

    await removerProduto(produto.id);
    mostrarToast(`${produto.nome} removido`);

    // Se estava editando o produto removido, sai da edição.
    if (produtoEmEdicao && produtoEmEdicao.id === produto.id) {
      setProdutoEmEdicao(null);
    }
  }

  return (
    <>
      <header className="admin-bar">
        <div className="admin-bar__brand">
          <BrandLogo />
          <span className="admin-bar__tag">Painel administrativo</span>
        </div>
        <div className="admin-bar__actions">
          <span className="admin-bar__user">Logado como <strong>{usuario.nome}</strong></span>
          <Link to="/">Ver loja</Link>
          <button type="button" onClick={sairDoPainel}>Sair</button>
        </div>
      </header>

      <main className="page">
        <div className="page__head">
          <p className="eyebrow eyebrow--dark">Admin</p>
          <h1 className="page__title">Produtos</h1>
        </div>

        <div className="admin">
          <ProductForm
            produtos={produtos}
            produtoEmEdicao={produtoEmEdicao}
            aoSalvar={salvarProduto}
            aoCancelar={() => setProdutoEmEdicao(null)}
          />
          <ProductTable
            produtos={produtos}
            carregando={carregando}
            aoEditar={editar}
            aoRemover={remover}
          />
        </div>
      </main>

      <Toast message={toast.mensagem} visible={toast.visivel} />
    </>
  );
}
