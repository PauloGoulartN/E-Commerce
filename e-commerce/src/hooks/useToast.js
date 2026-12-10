import { useRef, useState } from "react";

/**
 * Controla o aviso rápido (toast) de uma página.
 * Uso: const { toast, mostrarToast } = useToast();
 *      mostrarToast("Produto adicionado");
 *      <Toast message={toast.mensagem} visible={toast.visivel} />
 * @returns {{toast: {mensagem: string, visivel: boolean}, mostrarToast: Function}}
 */
export function useToast() {
  const [toast, setToast] = useState({ mensagem: "", visivel: false });
  // Guarda o timer para reiniciar a contagem se outro toast chegar antes de sumir.
  const timer = useRef(null);

  function mostrarToast(mensagem) {
    setToast({ mensagem, visivel: true });

    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setToast((atual) => ({ ...atual, visivel: false }));
    }, 2000);
  }

  return { toast, mostrarToast };
}
