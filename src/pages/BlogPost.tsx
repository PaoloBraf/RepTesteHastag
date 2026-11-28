import { Link, useParams } from "react-router-dom";
import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { buscarPost, POSTS } from "@/data/posts";
import { formatarData } from "@/lib/utils";
import NaoEncontrada from "./NaoEncontrada";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = buscarPost(slug);

  if (!post) return <NaoEncontrada />;

  const leiaTambem = POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Cabeçalho de leitura, em coluna estreita */}
      <header className="container pt-40 md:pt-56">
        <div className="mx-auto max-w-editorial">
          <Reveal>
            <Link to="/blog" className="link-quiet label-caps text-stone">
              Voltar ao blog
            </Link>
          </Reveal>
          <Reveal atraso={80}>
            <p className="label-caps mt-10">
              {post.categoria} <span aria-hidden="true">/</span>{" "}
              {formatarData(post.data)}
            </p>
            <h1 className="display-lg mt-6 text-balance">{post.titulo}</h1>
            <p className="label-caps mt-8">
              {post.autor} <span aria-hidden="true">/</span> {post.leitura}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Imagem de destaque */}
      <Reveal className="container mt-16 md:mt-20">
        <Figure imagem={post.imagem} loading="eager" className="mx-auto max-w-5xl" />
      </Reveal>

      {/* Corpo do texto */}
      <article className="container py-section">
        <div className="mx-auto max-w-editorial">
          <p className="border-l border-sand pl-6 font-display text-xl font-light italic leading-snug text-stone md:text-2xl">
            {post.resumo}
          </p>

          <div className="mt-14 space-y-7">
            {post.corpo.map((bloco, indice) =>
              bloco.startsWith("## ") ? (
                <Reveal key={indice}>
                  <h2 className="display-sm pt-8">{bloco.replace("## ", "")}</h2>
                </Reveal>
              ) : (
                <Reveal key={indice}>
                  <p className="text-pretty text-lg leading-[1.85] text-ink/85">
                    {bloco}
                  </p>
                </Reveal>
              ),
            )}
          </div>

          <footer className="mt-20 border-t border-sand pt-8">
            <p className="label-caps">
              Texto de {post.autor}, publicado em {formatarData(post.data)}
            </p>
          </footer>
        </div>
      </article>

      {/* Leia também */}
      <section aria-label="Outros textos" className="border-t border-sand">
        <div className="container py-20 md:py-28">
          <span className="label-caps">Leia também</span>
          <ul className="mt-12 grid gap-12 md:grid-cols-2 md:gap-gutter">
            {leiaTambem.map((item, indice) => (
              <Reveal as="li" key={item.slug} atraso={indice * 90}>
                <Link to={`/blog/${item.slug}`} className="group block">
                  <p className="label-caps">
                    {item.categoria} <span aria-hidden="true">/</span>{" "}
                    {formatarData(item.data)}
                  </p>
                  <h3 className="display-sm mt-4 text-balance transition-colors duration-250 ease-out group-hover:text-earth">
                    {item.titulo}
                  </h3>
                  <p className="mt-4 max-w-reading text-pretty text-sm leading-relaxed text-stone">
                    {item.resumo}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
