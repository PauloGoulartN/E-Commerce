/**
 * 2. Letreiro infinito (marquee).
 * Duas faixas idênticas lado a lado, cada uma com min-width: 100%, rodando
 * translateX(0 → -100%). Quando a 1ª sai da tela, a 2ª está onde a 1ª começou.
 * Cada faixa precisa ser pelo menos tão larga quanto a tela: se não for, aumente `repeat`.
 */
export default function SaleTicker({
  items = ["Liquidação termina em breve"],
  repeat = 6,
  speed,            // ex.: "30s" (maior = mais lento). Padrão no CSS: 22.7s
  variant,          // "dark" para a versão preta
  href,             // se passado, o letreiro inteiro vira link
  label,
}) {
  const lista = Array.from({ length: repeat }, () => items).flat();
  const conteudo = lista.map((texto, i) => (
    <span key={i} className="ticker__item">{texto}</span>
  ));

  const Tag = href ? "a" : "div";

  return (
    <Tag
      href={href}
      className={`ticker${variant ? ` ticker--${variant}` : ""}`}
      aria-label={href ? (label ?? items.join(" · ")) : undefined}
      style={speed ? { "--ticker-speed": speed } : undefined}
    >
      <div className="ticker__track">{conteudo}</div>
      <div className="ticker__track" aria-hidden="true">{conteudo}</div>
    </Tag>
  );
}
