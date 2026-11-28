import { cn, PROPORCAO_CLASSE } from "@/lib/utils";
import type { ImagemProjeto } from "@/data/types";

interface FigureProps {
  imagem: ImagemProjeto;
  className?: string;
  /** Ignora a proporção da imagem e usa a altura dada pelo container. */
  preencher?: boolean;
  /** Legenda discreta exibida abaixo da imagem. */
  legenda?: string;
  loading?: "lazy" | "eager";
}

/**
 * Imagem em moldura com hover sutil: leve zoom e retorno da saturação.
 * O comportamento visual vive na classe .media-frame, em src/index.css.
 */
export function Figure({
  imagem,
  className,
  preencher = false,
  legenda,
  loading = "lazy",
}: FigureProps) {
  return (
    <figure className={className}>
      <div
        className={cn(
          "media-frame",
          preencher ? "h-full" : PROPORCAO_CLASSE[imagem.orientacao],
        )}
      >
        <img src={imagem.src} alt={imagem.alt} loading={loading} decoding="async" />
      </div>
      {legenda && (
        <figcaption className="mt-4 font-sans text-xs leading-relaxed text-stone">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}
