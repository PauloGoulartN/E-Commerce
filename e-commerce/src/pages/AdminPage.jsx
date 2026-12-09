import { Link } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import { PRODUTOS } from "../data/produtos";

/** Painel administrativo: cadastro e estoque de produtos. */
export default function AdminPage() {
  return (
    <>
      <header className="admin-bar">
        <div className="admin-bar__brand">
          <Link to="/" className="logo">FORJA</Link>
          <span className="admin-bar__tag">Painel administrativo</span>
        </div>
        <div className="admin-bar__actions">
          <span className="admin-bar__user">Logado como <strong>Admin</strong></span>
          <Link to="/">Ver loja</Link>
          <button type="button">Sair</button>
        </div>
      </header>

      <main className="page">
        <div className="page__head">
          <p className="eyebrow eyebrow--dark">Admin</p>
          <h1 className="page__title">Produtos</h1>
        </div>

        <div className="admin">
          <ProductForm />
          <ProductTable produtos={PRODUTOS} />
        </div>
      </main>
    </>
  );
}
