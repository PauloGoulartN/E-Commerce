import { useState } from "react";
import { Link } from "react-router-dom";

const MENU = [
  { label: "Liquidação", href: "/#produtos", sale: true },
  { label: "Feminino", href: "/#produtos" },
  { label: "Masculino", href: "/#produtos" },
  { label: "Acessórios", href: "/#categorias" },
];

/**
 * Header. O hover que deixa o fundo branco é CSS puro (.header:hover).
 *
 * Props:
 *  - solid:    header branco fixo, sem flutuar sobre o conteúdo (páginas sem hero).
 *  - solidoAoRolar: deixa o header branco mas continua flutuando (home, quando o hero sai da tela).
 *
 * Classes já estilizadas no CSS:
 *  - "header--solid" → fundo branco (ex.: na home, depois que o hero sai da tela)
 *  - "is-open"       → abre o menu no celular
 *  - <span className="bag__count">N</span> dentro do link da sacola mostra o contador
 */
export default function Header({ solid = false, solidoAoRolar = false }) {
  // Menu do celular aberto ou fechado.
  const [menuAberto, setMenuAberto] = useState(false);

  let classeHeader = "header";
  if (solid || solidoAoRolar) classeHeader += " header--solid";
  if (menuAberto) classeHeader += " is-open";

  return (
    <div className={`header-wrapper${solid ? " header-wrapper--static" : ""}`}>
      <header className={classeHeader}>
        <button
          className="burger"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="nav"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <svg viewBox="0 0 24 24"><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" /></svg>
        </button>

        <nav className="nav" id="nav" aria-label="Principal">
          {MENU.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`menu-item${item.sale ? " menu-item--sale" : ""}`}
              onClick={() => setMenuAberto(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Link to="/" className="logo" aria-label="FORJA, página inicial">FORJA</Link>

        <div className="icons">
          <a href="/#produtos" className="icon-btn" aria-label="Buscar">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><line x1="16" y1="16" x2="21" y2="21" /></svg>
          </a>
          <a href="#" className="icon-btn icon-btn--hide-sm" aria-label="Favoritos">
            <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" /></svg>
          </a>
          <Link to="/login" className="icon-btn icon-btn--hide-sm" aria-label="Minha conta">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
          </Link>
          <Link to="/carrinho" className="icon-btn" aria-label="Sacola">
            <svg viewBox="0 0 24 24"><path d="M6 7h12l-1 14H7z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
          </Link>
        </div>
      </header>
    </div>
  );
}
