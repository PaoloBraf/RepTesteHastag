import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ESTUDIO } from "@/data/estudio";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export const NAVEGACAO = [
  { rotulo: "Projetos", href: "/projetos" },
  { rotulo: "Serviços", href: "/servicos" },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Blog", href: "/blog" },
  { rotulo: "Contato", href: "/contato" },
] as const;

export function Header() {
  const { pathname } = useLocation();
  const rolou = useScrolled(24);
  const [aberto, setAberto] = useState(false);

  /* A home tem hero de tela cheia, então o header começa transparente nela. */
  const sobreHero = pathname === "/" && !rolou;
  const solido = rolou || aberto || pathname !== "/";

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-400 ease-out",
        solido
          ? "border-b border-sand/70 bg-paper/95 py-5 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent py-8",
      )}
    >
      <div className="container flex items-center justify-between">
        <Link
          to="/"
          className={cn(
            "font-display text-[1.375rem] font-normal leading-none tracking-wider transition-colors duration-400 ease-out",
            sobreHero ? "text-paper" : "text-ink hover:text-earth",
          )}
          aria-label={`${ESTUDIO.nome}, ir para a página inicial`}
        >
          {ESTUDIO.nome}
        </Link>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {NAVEGACAO.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "relative font-sans text-label uppercase tracking-label transition-colors duration-250 ease-out",
                      "after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-400 after:ease-out",
                      sobreHero
                        ? "text-paper/80 hover:text-paper"
                        : "text-stone hover:text-earth",
                      isActive
                        ? "after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100",
                      isActive && (sobreHero ? "text-paper" : "text-ink"),
                    )
                  }
                >
                  {item.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setAberto((valor) => !valor)}
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          className={cn(
            "font-sans text-label uppercase tracking-label transition-colors duration-250 ease-out md:hidden",
            sobreHero ? "text-paper" : "text-ink",
          )}
        >
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>

      {/* Menu mobile em painel de papel, sem sombra */}
      <div
        id="menu-mobile"
        hidden={!aberto}
        className="border-t border-sand bg-paper md:hidden"
        style={{ minHeight: "calc(100svh - 4.75rem)" }}
      >
        <nav
          aria-label="Navegação principal, versão compacta"
          className="container flex min-h-[calc(100svh-4.75rem)] flex-col justify-between py-12"
        >
          <ul className="space-y-6">
            {NAVEGACAO.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "display-sm block transition-colors duration-250 ease-out",
                      isActive ? "text-earth" : "text-ink hover:text-earth",
                    )
                  }
                >
                  {item.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="space-y-2 pt-12">
            <p className="label-caps">Contato</p>
            <p className="font-sans text-sm text-stone">{ESTUDIO.email}</p>
            <p className="font-sans text-sm text-stone">{ESTUDIO.telefone}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
