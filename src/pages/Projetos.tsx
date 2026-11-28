import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { CATEGORIAS, PROJETOS } from "@/data/projetos";
import type { CategoriaProjeto } from "@/data/types";
import { cn, numeroOrdinal } from "@/lib/utils";

type Filtro = CategoriaProjeto | "Todos";

const FILTROS: Filtro[] = ["Todos", ...CATEGORIAS];

/**
 * Ritmo do grid assimétrico. O índice do item dentro da lista filtrada
 * define a coluna, a largura e o deslocamento vertical.
 */
const RITMO = [
  "md:col-span-7",
  "md:col-span-4 md:col-start-9 md:mt-40",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:col-start-7 md:mt-24",
  "md:col-span-6",
  "md:col-span-4 md:col-start-8 md:mt-32",
];

export default function Projetos() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const lista = useMemo(
    () =>
      filtro === "Todos"
        ? PROJETOS
        : PROJETOS.filter((projeto) => projeto.categoria === filtro),
    [filtro],
  );

  return (
    <>
      <PageHero
        rotulo="Projetos"
        titulo="Oito anos de obras construídas, em quatro categorias."
        texto="Casas, equipamentos culturais, requalificações e interiores. Cada ficha traz ano, local, área e o cliente, quando autorizado."
      />

      {/* Filtro discreto por categoria */}
      <div className="container">
        <Reveal>
          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-sand py-6"
          >
            {FILTROS.map((item) => {
              const ativo = filtro === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFiltro(item)}
                  aria-pressed={ativo}
                  className={cn(
                    "font-sans text-label uppercase tracking-label transition-colors duration-250 ease-out",
                    ativo ? "text-ink" : "text-stone hover:text-earth",
                  )}
                >
                  {item}
                  <span className="sr-only">
                    {ativo ? ", filtro ativo" : ""}
                  </span>
                </button>
              );
            })}
            <span className="label-caps ml-auto text-stone/70" aria-live="polite">
              {lista.length}{" "}
              {lista.length === 1 ? "projeto" : "projetos"}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Grid assimétrico */}
      <div className="container py-section">
        {lista.length === 0 ? (
          <p className="max-w-reading leading-relaxed text-stone">
            Nenhum projeto publicado nesta categoria por enquanto.
          </p>
        ) : (
          <div className="grid gap-y-24 md:grid-cols-12 md:gap-x-gutter">
            {lista.map((projeto, indice) => (
              <ProjectCard
                key={projeto.slug}
                projeto={projeto}
                numero={numeroOrdinal(indice)}
                className={RITMO[indice % RITMO.length]}
                usarGaleria={indice % 3 === 1}
                comResumo
                loading={indice < 2 ? "eager" : "lazy"}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
