import { Link } from "react-router-dom";
import type { Projeto } from "@/data/types";
import { cn } from "@/lib/utils";
import { Figure } from "./Figure";

interface ProjectCardProps {
  projeto: Projeto;
  /** Número de ordem exibido antes do nome, ex: 01 */
  numero: string;
  className?: string;
  /** Usa a primeira imagem da galeria em vez da capa. Ajuda a variar o ritmo. */
  usarGaleria?: boolean;
  /** Exibe o resumo do projeto abaixo dos metadados. */
  comResumo?: boolean;
  loading?: "lazy" | "eager";
}

/** Card de projeto reutilizável: imagem, número, nome e categoria. */
export function ProjectCard({
  projeto,
  numero,
  className,
  usarGaleria = false,
  comResumo = false,
  loading = "lazy",
}: ProjectCardProps) {
  const imagem =
    usarGaleria && projeto.galeria.length > 0 ? projeto.galeria[0] : projeto.capa;

  return (
    <article className={className}>
      <Link
        to={`/projetos/${projeto.slug}`}
        className="group block focus-visible:outline-none"
        aria-label={`Ver o projeto ${projeto.nome}`}
      >
        <Figure imagem={imagem} loading={loading} />

        <div className="mt-6 flex items-baseline gap-5">
          <span className="label-caps shrink-0 pt-1 text-stone/70">{numero}</span>
          <div className="min-w-0">
            <h3
              className={cn(
                "display-sm transition-colors duration-250 ease-out",
                "group-hover:text-earth",
              )}
            >
              {projeto.nome}
            </h3>
            <p className="label-caps mt-2">
              {projeto.categoria} <span aria-hidden="true">/</span> {projeto.ano}
            </p>
            {comResumo && (
              <p className="mt-4 max-w-reading text-sm leading-relaxed text-stone">
                {projeto.resumo}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
