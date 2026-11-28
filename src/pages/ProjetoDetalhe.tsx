import { Link, useParams } from "react-router-dom";
import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { buscarProjeto, proximoProjeto } from "@/data/projetos";
import NaoEncontrada from "./NaoEncontrada";

export default function ProjetoDetalhe() {
  const { slug = "" } = useParams();
  const projeto = buscarProjeto(slug);

  if (!projeto) return <NaoEncontrada />;

  const proximo = proximoProjeto(projeto.slug);

  const metadados = [
    { rotulo: "Ano", valor: String(projeto.ano) },
    { rotulo: "Local", valor: projeto.local },
    { rotulo: "Área", valor: projeto.area },
    { rotulo: "Categoria", valor: projeto.categoria },
    { rotulo: "Cliente", valor: projeto.cliente },
  ];

  return (
    <>
      {/* Cabeçalho */}
      <header className="container pb-14 pt-40 md:pb-20 md:pt-56">
        <Reveal>
          <Link to="/projetos" className="link-quiet label-caps text-stone">
            Voltar aos projetos
          </Link>
        </Reveal>
        <Reveal atraso={80}>
          <h1 className="display-lg mt-10 max-w-[24ch]">{projeto.nome}</h1>
        </Reveal>
        <Reveal atraso={160}>
          <p className="mt-8 max-w-editorial font-display text-xl font-light italic leading-snug text-stone md:text-2xl">
            {projeto.resumo}
          </p>
        </Reveal>
      </header>

      {/* Imagem de capa */}
      <Reveal>
        <Figure imagem={projeto.capa} loading="eager" className="w-full" />
      </Reveal>

      {/* Metadados em coluna lateral e texto descritivo */}
      <Section>
        <div className="container">
          <div className="grid gap-16 md:grid-cols-12 md:gap-gutter">
            <Reveal className="md:col-span-3">
              <dl className="border-t border-sand">
                {metadados.map((item) => (
                  <div
                    key={item.rotulo}
                    className="flex flex-col gap-1 border-b border-sand py-4"
                  >
                    <dt className="label-caps">{item.rotulo}</dt>
                    <dd className="font-sans text-sm text-ink">{item.valor}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="space-y-6 md:col-span-7 md:col-start-6">
              {projeto.descricao.map((paragrafo, indice) => (
                <Reveal key={indice} atraso={indice * 90}>
                  <p className="max-w-editorial text-pretty text-lg leading-relaxed text-ink/85">
                    {paragrafo}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Galeria vertical com respiro */}
      <section aria-label={`Galeria do projeto ${projeto.nome}`} className="pb-section">
        <div className="container space-y-24 md:space-y-40">
          {projeto.galeria.map((imagem, indice) => {
            /* Alterna largura e alinhamento para sustentar o ritmo editorial */
            const larguras = [
              "md:w-10/12",
              "md:ml-auto md:w-7/12",
              "md:mx-auto md:w-9/12",
              "md:w-8/12",
            ];
            return (
              <Reveal key={imagem.src + indice}>
                <Figure
                  imagem={imagem}
                  legenda={imagem.alt}
                  className={larguras[indice % larguras.length]}
                />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Navegação para o próximo projeto */}
      <section className="border-t border-sand">
        <Link
          to={`/projetos/${proximo.slug}`}
          className="group block py-20 transition-colors duration-400 ease-out hover:bg-sand/25 md:py-28"
        >
          <div className="container">
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-gutter">
              <div className="md:col-span-7">
                <span className="label-caps">Próximo projeto</span>
                <h2 className="display-md mt-6 transition-colors duration-250 ease-out group-hover:text-earth">
                  {proximo.nome}
                </h2>
                <p className="label-caps mt-4">
                  {proximo.categoria} <span aria-hidden="true">/</span>{" "}
                  {proximo.ano}
                </p>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <Figure imagem={proximo.capa} />
              </div>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
