import { useEffect, useRef, useState } from "react";

interface OpcoesReveal {
  /** Fração do elemento visível para disparar o reveal. */
  threshold?: number;
  /** Margem de antecipação, no formato do IntersectionObserver. */
  rootMargin?: string;
  /** Mantém o elemento visível depois do primeiro disparo. */
  umaVez?: boolean;
}

/**
 * Observa um elemento e informa quando ele entra na viewport,
 * para animações de fade com leve translateY.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  umaVez = true,
}: OpcoesReveal = {}) {
  const ref = useRef<T | null>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setVisivel(true);
            if (umaVez) observer.unobserve(entrada.target);
          } else if (!umaVez) {
            setVisivel(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(elemento);
    return () => observer.disconnect();
  }, [threshold, rootMargin, umaVez]);

  return { ref, visivel };
}
