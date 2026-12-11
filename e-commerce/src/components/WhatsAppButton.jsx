const TELEFONE = "5548992013964";
const MENSAGEM = "Olá! Gostaria de tirar uma dúvida sobre a FORJA.";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${TELEFONE}?text=${encodeURIComponent(MENSAGEM)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a FORJA pelo WhatsApp"
      title="Conversar pelo WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M4.2 16.8A9 9 0 1 1 7.8 20l-4.7 1.2 1.1-4.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.7 7.3c-.2-.4-.4-.5-.7-.5H8.5c-.3 0-.6.1-.8.4-.5.5-.7 1.1-.7 1.8 0 1.4 1 3.1 2.3 4.4 1.5 1.5 3.6 2.7 5.1 2.7 1 0 1.8-.4 2.1-1 .2-.4.3-.9.2-1.2-.1-.1-.3-.2-.5-.3l-1.9-.9c-.3-.1-.5-.1-.7.2l-.7.8c-.1.2-.3.2-.6.1-1.3-.6-2.3-1.5-2.9-2.7-.1-.3 0-.4.1-.5l.6-.7c.2-.2.2-.4.1-.6l-.5-2Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
