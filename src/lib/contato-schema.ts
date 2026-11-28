import { z } from "zod";

/** Validação do formulário de contato. */
export const contatoSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo, com pelo menos 3 letras.")
    .max(80, "O nome pode ter no máximo 80 caracteres."),
  email: z
    .string()
    .trim()
    .min(1, "Informe um e-mail para que possamos responder.")
    .email("Este e-mail não parece válido. Confira o endereço."),
  assunto: z
    .string()
    .trim()
    .min(1, "Escolha um assunto.")
    .refine(
      (valor) => ASSUNTOS.includes(valor as (typeof ASSUNTOS)[number]),
      "Escolha um dos assuntos da lista.",
    ),
  mensagem: z
    .string()
    .trim()
    .min(20, "Conte um pouco mais: pelo menos 20 caracteres.")
    .max(1200, "A mensagem pode ter no máximo 1200 caracteres."),
});

export const ASSUNTOS = [
  "Projeto arquitetônico",
  "Interiores",
  "Consultoria",
  "Reforma e retrofit",
  "Paisagismo",
  "Imprensa",
  "Trabalhar no estúdio",
  "Outro assunto",
] as const;

export type ContatoFormulario = z.infer<typeof contatoSchema>;
