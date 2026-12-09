import { Link } from "react-router-dom";

const COLUNAS = [
  { titulo: "Ajuda", links: [["Trocas e devoluções", "#"], ["Prazos de entrega", "#"], ["Guia de tamanhos", "#"], ["Fale conosco", "#"]] },
  { titulo: "Loja", links: [["Feminino", "/#produtos"], ["Masculino", "/#produtos"], ["Acessórios", "/#categorias"], ["Liquidação", "/#produtos"]] },
  { titulo: "Conta", links: [["Entrar", "/login"], ["Minha sacola", "/carrinho"], ["Painel admin", "/admin"]] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div>
          <Link to="/" className="logo logo--footer">FORJA</Link>
          <p className="footer__about">Roupas de treino feitas para durar mais que a sua planilha.</p>
        </div>
        {COLUNAS.map((col) => (
          <div key={col.titulo}>
            <h3>{col.titulo}</h3>
            {col.links.map(([texto, href]) =>
              href.startsWith("/") && !href.includes("#")
                ? <Link key={texto} to={href}>{texto}</Link>
                : <a key={texto} href={href}>{texto}</a>,
            )}
          </div>
        ))}
      </div>
      <p className="footer__copy">© 2026 FORJA. Fotos: Unsplash.</p>
    </footer>
  );
}
