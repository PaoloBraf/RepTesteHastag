import { buttonVariants } from "@/components/ui";
import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  return (
    <section className="container flex min-h-[70svh] flex-col justify-center py-40">
      <span className="label-caps">Erro 404</span>
      <h1 className="display-lg mt-8 max-w-[22ch] text-balance">
        Esta página não existe ou foi movida.
      </h1>
      <p className="mt-8 max-w-reading leading-relaxed text-stone">
        Verifique o endereço ou volte para o início. Se você chegou aqui por um
        link nosso, escreva para o estúdio e vamos corrigir.
      </p>
      <div className="mt-12 flex flex-wrap items-center gap-10">
        <Link
          to="/"
          className={buttonVariants({ size: "lg" })}
        >
          Voltar ao início
        </Link>
        <Link to="/projetos" className="link-quiet label-caps text-ink">
          Ver os projetos
        </Link>
      </div>
    </section>
  );
}
