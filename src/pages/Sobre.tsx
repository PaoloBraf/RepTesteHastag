import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui";
import { Figure } from "@/components/Figure";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { EQUIPE, ESTUDIO, VALORES } from "@/data/estudio";
import { IMAGENS } from "@/data/images";

export default function Sobre() {
  return (
    <>
      <PageHero
        rotulo="Sobre"
        titulo="Um estúdio de dezesseis pessoas, oito projetos por ano."
        texto="Fundado em 2009 em São Paulo, o ARCH STUDIO trabalha em arquitetura, interiores e paisagismo, com obras no Sudeste e no litoral norte paulista."
      />

      <Reveal>
        <Figure
          imagem={{
            src: IMAGENS.heroSobre,
            alt: "Ambiente de trabalho do estúdio, com superfícies claras e luz natural",
            orientacao: "paisagem",
          }}
          className="w-full"
        />
      </Reveal>

      {/* História, em colunas assimétricas */}
      <Section rotulo="História">
        <div className="container">
          <div className="grid gap-16 md:grid-cols-12 md:gap-gutter">
            <Reveal className="md:col-span-5">
              <h2 className="display-md max-w-[22ch] text-balance">
                Começamos com uma reforma de quarenta metros quadrados.
              </h2>
            </Reveal>

            <Reveal atraso={120} className="space-y-6 md:col-span-5 md:col-start-7">
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                O primeiro trabalho do escritório foi a reforma de um
                apartamento de quarenta metros quadrados no centro de São
                Paulo, em 2009. O orçamento era curto e a única decisão
                relevante foi remover duas paredes e deixar a laje de concreto
                à vista. Esse projeto definiu o método que seguimos usando:
                entender o que já existe antes de propor o que vai ser
                construído.
              </p>
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Dezessete anos depois, somos dezesseis pessoas e desenvolvemos
                cerca de oito projetos por ano, entre casas, equipamentos
                culturais, requalificações e interiores. O número é
                deliberadamente baixo: queremos sócios presentes em cada
                reunião de obra.
              </p>
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Mantemos uma biblioteca física de materiais no escritório, com
                amostras expostas ao tempo desde 2016. É nela que decidimos a
                maior parte das especificações, e não em catálogo.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Abordagem */}
      <Section rotulo="Abordagem" divisor>
        <div className="container">
          <div className="grid gap-x-gutter gap-y-16 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Nosso processo tem quatro etapas, e nenhuma delas começa no
                desenho. A primeira é o levantamento, a segunda é a conversa
                com quem vai usar, a terceira é a restrição voluntária de
                materiais e só então vem a proposta formal.
              </p>
            </Reveal>

            <ul className="grid gap-12 md:col-span-8 md:col-start-5 md:grid-cols-2 md:gap-x-gutter md:gap-y-16">
              {VALORES.map((valor, indice) => (
                <Reveal as="li" key={valor.numero} atraso={indice * 90}>
                  <div className="flex items-baseline gap-5 border-t border-sand pt-6">
                    <span className="label-caps shrink-0 pt-1">{valor.numero}</span>
                    <div>
                      <h3 className="display-sm">{valor.titulo}</h3>
                      <p className="mt-4 max-w-reading text-pretty text-sm leading-relaxed text-stone">
                        {valor.texto}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Equipe */}
      <Section rotulo="Equipe" divisor>
        <div className="container">
          <ul className="grid gap-x-gutter gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPE.map((membro, indice) => (
              <Reveal as="li" key={membro.nome} atraso={indice * 90}>
                <Figure imagem={membro.foto} />
                <h3 className="display-sm mt-6">{membro.nome}</h3>
                <p className="label-caps mt-2">{membro.cargo}</p>
                <p className="mt-5 text-pretty text-sm leading-relaxed text-stone">
                  {membro.bio}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Chamada */}
      <Section divisor>
        <div className="container">
          <Reveal className="max-w-editorial">
            <p className="display-md text-balance">
              Quer conhecer o escritório? Recebemos visitas às quintas, com
              agendamento prévio.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-10">
              <Link
                to="/contato"
                className={buttonVariants({ size: "lg" })}
              >
                Agendar visita
              </Link>
              <a href={`tel:${ESTUDIO.telefoneLink}`} className="link-quiet label-caps text-ink">
                {ESTUDIO.telefone}
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
