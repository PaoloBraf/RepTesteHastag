import type { ElementType, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em milissegundos, para escalonar itens de uma lista. */
  atraso?: number;
  /** Tag renderizada. Permite usar section, article, li e afins. */
  as?: ElementType;
}

/**
 * Revela o conteúdo com fade e leve translateY quando ele entra na viewport.
 * Respeita prefers-reduced-motion pelo reset global em src/index.css.
 */
export function Reveal({
  children,
  className,
  atraso = 0,
  as: Tag = "div",
}: RevealProps) {
  const { ref, visivel } = useReveal<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${atraso}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-editorial",
        visivel ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
