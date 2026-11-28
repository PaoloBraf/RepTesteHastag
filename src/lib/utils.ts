import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Concatena classes do Tailwind resolvendo conflitos. Padrão shadcn/ui. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formata uma data ISO para o padrão editorial, ex: 14 de outubro de 2026. */
export function formatarData(iso: string): string {
  const data = new Date(`${iso}T12:00:00`);
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Número de ordem com dois dígitos, ex: 1 vira 01. */
export function numeroOrdinal(indice: number): string {
  return String(indice + 1).padStart(2, "0");
}

export const PROPORCAO_CLASSE: Record<string, string> = {
  retrato: "aspect-[3/4]",
  paisagem: "aspect-[3/2]",
  quadrado: "aspect-square",
};
