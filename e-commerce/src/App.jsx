import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import RotaProtegida from "./components/RotaProtegida";

/**
 * Rotas da aplicação.
 *  /          → loja (landing + vitrine)
 *  /login     → login do cliente / acesso do admin
 *  /carrinho  → sacola de compras
 *  /admin     → painel administrativo (cadastro de produtos), só para o admin
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/carrinho" element={<CartPage />} />
      <Route
        path="/admin"
        element={
          <RotaProtegida>
            <AdminPage />
          </RotaProtegida>
        }
      />
    </Routes>
  );
}
