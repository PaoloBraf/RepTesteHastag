import { Link } from "react-router-dom";
import { ESTUDIO } from "@/data/estudio";
import { NAVEGACAO } from "./Header";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-sand">
      <div className="container py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-gutter">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-[1.75rem] font-normal leading-none tracking-wider text-ink transition-colors duration-250 ease-out hover:text-earth"
            >
              {ESTUDIO.nome}
            </Link>
            <p className="mt-6 max-w-reading font-display text-xl font-light italic leading-snug text-stone">
              {ESTUDIO.posicionamento}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé" className="md:col-span-2">
            <h2 className="label-caps">Navegação</h2>
            <ul className="mt-6 space-y-3">
              {NAVEGACAO.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="font-sans text-sm text-ink transition-colors duration-250 ease-out hover:text-earth"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="label-caps">Contato</h2>
            <address className="mt-6 space-y-3 font-sans text-sm not-italic text-stone">
              <p className="text-ink">{ESTUDIO.endereco.linha1}</p>
              <p>{ESTUDIO.endereco.linha2}</p>
              <p>{ESTUDIO.endereco.cep}</p>
              <p className="pt-3">
                <a href={`mailto:${ESTUDIO.email}`} className="link-quiet">
                  {ESTUDIO.email}
                </a>
              </p>
              <p>
                <a href={`tel:${ESTUDIO.telefoneLink}`} className="link-quiet">
                  {ESTUDIO.telefone}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-2 md:col-start-11">
            <h2 className="label-caps">Redes</h2>
            <ul className="mt-6 space-y-3">
              {ESTUDIO.redes.map((rede) => (
                <li key={rede.nome}>
                  <a
                    href={rede.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-sans text-sm text-ink transition-colors duration-250 ease-out hover:text-earth"
                  >
                    {rede.nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-sand pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label-caps text-stone/80">
            © {ano} {ESTUDIO.nome}. Todos os direitos reservados.
          </p>
          <p className="label-caps text-stone/80">
            Arquitetura e interiores desde {ESTUDIO.fundacao}
          </p>
        </div>
      </div>
    </footer>
  );
}
