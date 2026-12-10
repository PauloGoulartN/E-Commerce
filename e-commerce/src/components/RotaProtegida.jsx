import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

/**
 * Só mostra o conteúdo (children) para o admin.
 * Qualquer outra pessoa é mandada para o /login.
 */
export default function RotaProtegida({ children }) {
  const { usuario } = useAuth();

  if (!usuario || usuario.perfil !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
