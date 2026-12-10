import { useEffect, useState } from "react";

/**
 * Diz se o elemento com o id informado saiu da tela.
 * Usado na home para deixar o header branco quando o hero some,
 * senão o texto branco do header fica invisível sobre as seções brancas.
 * @param {string} id - id do elemento observado (ex.: "hero")
 * @returns {boolean} true quando o elemento não está mais visível
 */
export function useOutOfView(id) {
  const [fora, setFora] = useState(false);

  useEffect(() => {
    const elemento = document.getElementById(id);
    if (!elemento) return;

    const observer = new IntersectionObserver(([entrada]) => {
      setFora(!entrada.isIntersecting);
    });

    observer.observe(elemento);

    // Para de observar quando a página sai da tela.
    return () => observer.disconnect();
  }, [id]);

  return fora;
}
