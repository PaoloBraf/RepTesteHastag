import { Reveal } from "./Reveal";

interface PageHeroProps {
  rotulo: string;
  titulo: string;
  texto?: string;
}

/** Cabeçalho editorial das páginas internas. */
export function PageHero({ rotulo, titulo, texto }: PageHeroProps) {
  return (
    <header className="container pb-16 pt-40 md:pb-24 md:pt-56">
      <Reveal>
        <span className="label-caps">{rotulo}</span>
      </Reveal>
      <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-gutter">
        <Reveal atraso={80} className="md:col-span-7">
          <h1 className="display-lg">{titulo}</h1>
        </Reveal>
        {texto && (
          <Reveal atraso={160} className="md:col-span-4 md:col-start-9">
            <p className="max-w-reading text-pretty text-base leading-relaxed text-stone">
              {texto}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
