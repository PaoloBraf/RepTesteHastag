import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SERVICOS } from "@/data/servicos";

export default function Servicos() {
  return (
    <>
      <PageHero
        rotulo="Serviços"
        titulo="Cinco frentes de trabalho, um só método."
        texto="Atuamos do estudo de viabilidade ao acompanhamento de obra. Também aceitamos consultorias pontuais, sem vínculo de continuidade."
      />

      <Section semEspaco className="pb-section">
        <div className="container">
          <ul className="border-t border-sand">
            {SERVICOS.map((servico, indice) => (
              <Reveal
                as="li"
                key={servico.numero}
                atraso={indice * 70}
                className="border-b border-sand py-14 md:py-20"
              >
                <div className="grid gap-8 md:grid-cols-12 md:gap-gutter">
                  <div className="md:col-span-1">
                    <span className="label-caps">{servico.numero}</span>
                  </div>

                  <div className="md:col-span-4">
                    <h2 className="display-md text-balance">{servico.titulo}</h2>
                  </div>

                  <div className="md:col-span-4">
                    <p className="max-w-reading text-pretty leading-relaxed text-stone">
                      {servico.descricao}
                    </p>
                  </div>

                  <div className="md:col-span-3">
                    <h3 className="label-caps">Entregas</h3>
                    <ul className="mt-5 space-y-2">
                      {servico.entregas.map((entrega) => (
                        <li
                          key={entrega}
                          className="font-sans text-sm leading-relaxed text-ink/80"
                        >
                          {entrega}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Como trabalhamos */}
      <Section rotulo="Processo" divisor>
        <div className="container">
          <div className="grid gap-16 md:grid-cols-12 md:gap-gutter">
            <Reveal className="md:col-span-5">
              <h2 className="display-md max-w-[20ch] text-balance">
                O primeiro encontro é uma conversa, não uma proposta.
              </h2>
            </Reveal>
            <Reveal atraso={120} className="space-y-6 md:col-span-5 md:col-start-7">
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Começamos com uma reunião de uma hora, sem custo, para
                entender o terreno ou o imóvel, o prazo pretendido e a ordem
                de grandeza do investimento. Só depois dessa conversa
                apresentamos escopo, cronograma e honorários.
              </p>
              <p className="max-w-reading text-pretty leading-relaxed text-stone">
                Honorários de projeto arquitetônico são calculados por metro
                quadrado de área construída, com faixas definidas por
                complexidade. Consultorias são cobradas por entrega fechada.
              </p>
              <Link to="/contato" className="link-quiet label-caps inline-block text-ink">
                Marcar a primeira conversa
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
