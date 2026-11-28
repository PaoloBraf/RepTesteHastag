import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Rótulo pequeno em caixa alta exibido acima do conteúdo. */
  rotulo?: string;
  id?: string;
  /** Remove o espaçamento vertical padrão. */
  semEspaco?: boolean;
  /** Linha fina no topo da seção. */
  divisor?: boolean;
}

/** Seção editorial com respiro generoso, rótulo opcional e reveal animado. */
export function Section({
  children,
  className,
  rotulo,
  id,
  semEspaco = false,
  divisor = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        !semEspaco && "py-section",
        divisor && "border-t border-sand",
        className,
      )}
    >
      {rotulo && (
        <Reveal className="container mb-12 md:mb-20">
          <span className="label-caps">{rotulo}</span>
        </Reveal>
      )}
      {children}
    </section>
  );
}
