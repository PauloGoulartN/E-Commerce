import { Link } from "react-router-dom";

export default function BrandLogo() {
  return (
    <Link to="/" className="logo" aria-label="FORJA, página inicial">
      <img className="logo__mark" src="/brand-mark.svg" alt="" />
      <span className="logo__wordmark" aria-hidden="true" />
    </Link>
  );
}
