import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button, Field, Input, Textarea } from "@/components/ui";
import { ESTUDIO } from "@/data/estudio";
import {
  ASSUNTOS,
  contatoSchema,
  type ContatoFormulario,
} from "@/lib/contato-schema";
import { cn } from "@/lib/utils";

type Estado = "inativo" | "enviando" | "sucesso" | "erro";

export default function Contato() {
  const [estado, setEstado] = useState<Estado>("inativo");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContatoFormulario>({
    resolver: zodResolver(contatoSchema),
    mode: "onBlur",
    defaultValues: { nome: "", email: "", assunto: "", mensagem: "" },
  });

  async function onSubmit(dados: ContatoFormulario) {
    setEstado("enviando");

    try {
      /* Envio simulado. Para plugar uma API real, troque este bloco por:
       *
       * const resposta = await fetch("/api/contato", {
       *   method: "POST",
       *   headers: { "Content-Type": "application/json" },
       *   body: JSON.stringify(dados),
       * });
       * if (!resposta.ok) throw new Error("Falha no envio");
       */
      console.log("Mensagem de contato recebida:", dados);
      await new Promise((resolve) => setTimeout(resolve, 700));

      setEstado("sucesso");
      toast.success("Mensagem enviada.", {
        description: "Respondemos em até dois dias úteis.",
      });
      reset();
    } catch (erro) {
      console.error("Erro ao enviar o formulário de contato:", erro);
      setEstado("erro");
      toast.error("Não foi possível enviar.", {
        description: `Tente novamente ou escreva para ${ESTUDIO.email}.`,
      });
    }
  }

  const enviando = estado === "enviando" || isSubmitting;

  return (
    <>
      <PageHero
        rotulo="Contato"
        titulo="Conte o que você pretende construir."
        texto="Respondemos todas as mensagens em até dois dias úteis. Para orçamentos, ajuda muito saber a localização, a área aproximada e o prazo pretendido."
      />

      <div className="container pb-section">
        <div className="grid gap-20 md:grid-cols-12 md:gap-gutter">
          {/* Formulário */}
          <Reveal className="md:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
              <Field id="nome" rotulo="Nome" erro={errors.nome?.message}>
                <Input
                  id="nome"
                  autoComplete="name"
                  placeholder="Como devemos chamar você"
                  aria-invalid={Boolean(errors.nome)}
                  aria-describedby="nome-erro"
                  {...register("nome")}
                />
              </Field>

              <Field id="email" rotulo="E-mail" erro={errors.email?.message}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-erro"
                  {...register("email")}
                />
              </Field>

              <Field id="assunto" rotulo="Assunto" erro={errors.assunto?.message}>
                <select
                  id="assunto"
                  aria-invalid={Boolean(errors.assunto)}
                  aria-describedby="assunto-erro"
                  className={cn(
                    "w-full appearance-none rounded-none border-0 border-b border-sand bg-transparent pb-3 pt-2",
                    "font-sans text-base text-ink transition-colors duration-250 ease-out",
                    "focus:border-earth focus:outline-none focus:ring-0",
                    "aria-[invalid=true]:border-destructive",
                  )}
                  {...register("assunto")}
                >
                  <option value="">Selecione um assunto</option>
                  {ASSUNTOS.map((assunto) => (
                    <option key={assunto} value={assunto}>
                      {assunto}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="mensagem" rotulo="Mensagem" erro={errors.mensagem?.message}>
                <Textarea
                  id="mensagem"
                  rows={6}
                  placeholder="Localização, área aproximada, prazo pretendido e o que você espera do projeto"
                  aria-invalid={Boolean(errors.mensagem)}
                  aria-describedby="mensagem-erro"
                  {...register("mensagem")}
                />
              </Field>

              <div className="flex flex-wrap items-center gap-8 pt-2">
                <Button type="submit" size="lg" disabled={enviando}>
                  {enviando ? "Enviando" : "Enviar mensagem"}
                </Button>

                {/* Feedback visual persistente, além do toast */}
                <p role="status" aria-live="polite" className="font-sans text-sm">
                  {estado === "sucesso" && (
                    <span className="text-earth">
                      Recebemos sua mensagem. Respondemos em até dois dias úteis.
                    </span>
                  )}
                  {estado === "erro" && (
                    <span className="text-destructive">
                      Algo falhou no envio. Tente novamente em instantes.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </Reveal>

          {/* Informações de contato */}
          <Reveal atraso={120} className="md:col-span-4 md:col-start-9">
            <div className="space-y-12 border-t border-sand pt-8">
              <div>
                <h2 className="label-caps">Estúdio</h2>
                <address className="mt-5 space-y-1 font-sans text-sm not-italic leading-relaxed text-stone">
                  <p className="text-ink">{ESTUDIO.endereco.linha1}</p>
                  <p>{ESTUDIO.endereco.linha2}</p>
                  <p>{ESTUDIO.endereco.cep}</p>
                </address>
              </div>

              <div>
                <h2 className="label-caps">Direto</h2>
                <ul className="mt-5 space-y-2 font-sans text-sm">
                  <li>
                    <a href={`mailto:${ESTUDIO.email}`} className="link-quiet">
                      {ESTUDIO.email}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${ESTUDIO.telefoneLink}`} className="link-quiet">
                      {ESTUDIO.telefone}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 font-sans text-sm text-stone">{ESTUDIO.horario}</p>
              </div>

              <div>
                <h2 className="label-caps">Redes</h2>
                <ul className="mt-5 space-y-2">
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

              <div>
                <h2 className="label-caps">Visitas</h2>
                <p className="mt-5 max-w-reading font-sans text-sm leading-relaxed text-stone">
                  Recebemos visitas às quintas, das 14h às 17h, com
                  agendamento prévio por e-mail.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
