import { useRef } from "react";
import { FRETE_GRATIS_ACIMA_DE } from "../utils/carrinho";
import { formatBRL } from "../utils/format";

const TELEFONE = "5548992013964";
const MENSAGEM = "Olá! Gostaria de tirar uma dúvida sobre a FORJA.";

const DUVIDAS = [
  {
    pergunta: "Como faço uma compra?",
    resposta: "Escolha uma peça e um tamanho, adicione à sacola e vá até ela para finalizar a compra.",
  },
  {
    pergunta: "Como vejo os tamanhos disponíveis?",
    resposta: "Na vitrine, clique em “Escolher tamanho” na peça que você gostou. Se precisar de ajuda com o caimento, fale com a gente pelo WhatsApp.",
  },
  {
    pergunta: "Quanto custa o frete?",
    resposta: `O valor aparece no resumo da sacola. O frete é grátis em compras acima de ${formatBRL(FRETE_GRATIS_ACIMA_DE)}.`,
  },
  {
    pergunta: "Como solicito uma troca?",
    resposta: "Fale com a FORJA pelo WhatsApp para solicitar a troca. Se tiver o número do pedido, tenha-o em mãos.",
  },
];

export default function WhatsAppButton() {
  const painel = useRef(null);

  return (
    <>
      <button
        className="help-float"
        type="button"
        aria-haspopup="dialog"
        aria-controls="ajuda-forja"
        onClick={() => painel.current.showModal()}
      >
        <span className="help-float__icon" aria-hidden="true">?</span>
        Precisa de ajuda?
      </button>

      <dialog ref={painel} className="help-panel" id="ajuda-forja" aria-labelledby="ajuda-forja-titulo">
        <div className="help-panel__header">
          <h2 id="ajuda-forja-titulo">Como podemos ajudar?</h2>
          <form method="dialog">
            <button className="help-panel__close" type="submit" aria-label="Fechar ajuda">×</button>
          </form>
        </div>

        {DUVIDAS.map(({ pergunta, resposta }) => (
          <details className="help-panel__topic" name="ajuda-forja-assuntos" key={pergunta}>
            <summary>{pergunta}</summary>
            <p>{resposta}</p>
          </details>
        ))}

        <a
          className="btn btn--dark btn--block help-panel__contact"
          href={`https://wa.me/${TELEFONE}?text=${encodeURIComponent(MENSAGEM)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar pelo WhatsApp
        </a>
      </dialog>
    </>
  );
}
