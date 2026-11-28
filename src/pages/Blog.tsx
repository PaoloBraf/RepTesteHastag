import { Link } from "react-router-dom";
import { Figure } from "@/components/Figure";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { POSTS } from "@/data/posts";
import { formatarData } from "@/lib/utils";

export default function Blog() {
  const [destaque, ...demais] = POSTS;

  return (
    <>
      <PageHero
        rotulo="Blog"
        titulo="Notas de projeto, materiais e processo."
        texto="Textos curtos escritos pela equipe sobre decisões reais tomadas nas obras em andamento."
      />

      {/* Post em destaque */}
      <article className="container">
        <Reveal>
          <Link
            to={`/blog/${destaque.slug}`}
            className="group grid gap-10 border-y border-sand py-14 md:grid-cols-12 md:gap-gutter md:py-20"
          >
            <div className="md:col-span-7">
              <p className="label-caps">
                {destaque.categoria} <span aria-hidden="true">/</span>{" "}
                {formatarData(destaque.data)}
              </p>
              <h2 className="display-md mt-6 max-w-[24ch] text-balance transition-colors duration-250 ease-out group-hover:text-earth">
                {destaque.titulo}
              </h2>
              <p className="mt-6 max-w-reading text-pretty leading-relaxed text-stone">
                {destaque.resumo}
              </p>
              <p className="label-caps mt-8">
                {destaque.autor} <span aria-hidden="true">/</span>{" "}
                {destaque.leitura}
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Figure imagem={destaque.imagem} loading="eager" />
            </div>
          </Link>
        </Reveal>
      </article>

      {/* Lista editorial dos demais posts */}
      <div className="container py-section">
        <ul className="border-t border-sand">
          {demais.map((post, indice) => (
            <Reveal
              as="li"
              key={post.slug}
              atraso={indice * 70}
              className="border-b border-sand"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="group grid gap-6 py-10 md:grid-cols-12 md:gap-gutter md:py-14"
              >
                <p className="label-caps md:col-span-2 md:pt-2">
                  {formatarData(post.data)}
                </p>
                <div className="md:col-span-6">
                  <h2 className="display-sm text-balance transition-colors duration-250 ease-out group-hover:text-earth">
                    {post.titulo}
                  </h2>
                  <p className="mt-4 max-w-reading text-pretty text-sm leading-relaxed text-stone">
                    {post.resumo}
                  </p>
                </div>
                <p className="label-caps md:col-span-2 md:col-start-10 md:pt-2 md:text-right">
                  {post.categoria}
                </p>
                <p className="label-caps md:col-span-1 md:pt-2 md:text-right">
                  {post.leitura.replace(" de leitura", "")}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </>
  );
}
