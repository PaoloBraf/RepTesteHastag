import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui";
import { Figure } from "@/components/Figure";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { CLIENTES, ESTUDIO, RECONHECIMENTOS } from "@/data/estudio";
import { IMAGENS } from "@/data/images";
import { PROJETOS_DESTAQUE } from "@/data/projetos";
import { numeroOrdinal } from "@/lib/utils";

export default function Home() {
  const [primeiro, segundo, terceiro, quarto] = PROJETOS_DESTAQUE;

  return (
    <>
      {/* Hero de tela cheia */}
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <img
          src={IMAGENS.heroHome}
          alt="Fachada de concreto aparente recortada pela vegetação ao amanhecer"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        {/* Escurecimento em degrade: garante contraste do titulo e da navegacao */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/55 to-transparent"
        />

        <div className="container relative flex h-full flex-col justify-end pb-24 md:pb-32">
          <h1 className="display-xl max-w-[18ch] text-paper">{ESTUDIO.nome}</h1>
          <p className="mt-8 max-w-[26ch] font-display text-2xl font-light italic leading-snug text-paper/85 md:max-w-[34ch] md:text-3xl">
            {ESTUDIO.posicionamento}
          </p>
        </div>

        {/* Indicador discreto de rolagem */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center">
          <a
            href="#projetos"
            className="group flex flex-col items-center gap-3 text-paper/70 transition-colors duration-250 ease-out hover:text-paper"
          >
            <span className="label-caps text-paper/70 group-hover:text-paper">
              Rolar
            </span>
            <span
              aria-hidden="true"
              className="h-10 w-px animate-scroll-hint bg-paper/60"
            />
            <span className="sr-only">Ir para os projetos em destaque</span>
          </a>
        </div>
      </section>

      {/* Projetos em destaque, em layout assimétrico */}
      <Section id="projetos" rotulo="Selecionados">
        <div className="container">
          <div className="grid gap-y-24 md:grid-cols-12 md:gap-x-gutter">
            <ProjectCard
              projeto={primeiro}
              numero={numeroOrdinal(0)}
              className="md:col-span-7"
            />
            <ProjectCard
              projeto={segundo}
              numero={numeroOrdinal(1)}
              className="md:col-span-4 md:col-start-9 md:mt-40"
              usarGaleria
            />
            <ProjectCard
              projeto={terceiro}
              numero={numeroOrdinal(2)}
              className="md:col-span-5 md:col-start-2"
            />
            <ProjectCard
              projeto={quarto}
              numero={numeroOrdinal(3)}
              className="md:col-span-6 md:col-start-7 md:mt-28"
            />
          </div>

          <Reveal className="mt-24 md:mt-32">
            <Link to="/projetos" className="link-quiet label-caps text-ink">
              Ver todos os projetos
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Filosofia do estúdio */}
      <Section rotulo="Filosofia" divisor>
        <div className="container">
          <div className="grid gap-16 md:grid-cols-12 md:gap-gutter">
            <Reveal className="md:col-span-7 md:col-start-2">
              <blockquote className="display-md max-w-editorial text-balance">
                A arquitetura que nos interessa não pede atenção. Ela organiza
                a luz, acomoda o corpo e depois se cala.
              </blockquote>
              <p className="label-caps mt-10">Helena Vasques, sócia fundadora</p>
            </Reveal>

            <Reveal atraso={120} className="space-y-6 md:col-span-3 md:col-start-10 md:pt-4">
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Trabalhamos com poucos materiais e com o tempo que cada obra
                exige. Cada projeto começa por um levantamento honesto do que
                já existe no lugar: a topografia, a construção preexistente, a
                trajetória do sol e os hábitos de quem vai ocupar o espaço.
              </p>
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Aceitamos um número reduzido de projetos por ano para estar no
                canteiro. É lá que o desenho se confirma ou se corrige.
              </p>
              <Link to="/sobre" className="link-quiet label-caps inline-block text-ink">
                Sobre o estúdio
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Imagem de respiro, largura total */}
      <Reveal>
        <Figure
          imagem={{
            src: IMAGENS.vazio,
            alt: "Ambiente interno amplo e vazio, com luz lateral difusa",
            orientacao: "paisagem",
          }}
          className="w-full"
        />
      </Reveal>

      {/* Prêmios e clientes */}
      <Section rotulo="Reconhecimento">
        <div className="container">
          <div className="grid gap-20 md:grid-cols-12 md:gap-gutter">
            <div className="md:col-span-7">
              <ul className="divide-y divide-sand border-t border-sand">
                {RECONHECIMENTOS.map((item, indice) => (
                  <Reveal
                    as="li"
                    key={`${item.ano}-${item.titulo}`}
                    atraso={indice * 60}
                    className="grid grid-cols-[4rem_1fr] gap-4 py-5 md:grid-cols-[5rem_1fr_auto] md:gap-8"
                  >
                    <span className="label-caps pt-1">{item.ano}</span>
                    <span className="font-sans text-sm leading-relaxed text-ink">
                      {item.titulo}
                    </span>
                    <span className="label-caps col-start-2 md:col-start-3 md:pt-1 md:text-right">
                      {item.origem}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <h2 className="label-caps">Clientes</h2>
              <ul className="mt-6 space-y-3">
                {CLIENTES.map((cliente, indice) => (
                  <Reveal
                    as="li"
                    key={cliente}
                    atraso={indice * 40}
                    className="font-sans text-sm text-stone"
                  >
                    {cliente}
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Chamada final para contato */}
      <Section divisor>
        <div className="container">
          <Reveal className="max-w-editorial">
            <span className="label-caps">Novos projetos</span>
            <p className="display-md mt-8 text-balance">
              Estamos recebendo projetos para o segundo semestre. Conte o que
              você pretende construir.
            </p>
            <div className="mt-12">
              <Link
                to="/contato"
                className={buttonVariants({ size: "lg" })}
              >
                Falar com o estúdio
              </Link>
            </div>
            <p className="mt-10 font-sans text-sm text-stone">
              Ou escreva para{" "}
              <a href={`mailto:${ESTUDIO.email}`} className="link-quiet">
                {ESTUDIO.email}
              </a>
            </p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
