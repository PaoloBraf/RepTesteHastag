import type { ReactNode } from "react";
import { Label } from "./label";

interface FieldProps {
  id: string;
  rotulo: string;
  erro?: string;
  children: ReactNode;
}

/** Agrupa rótulo, campo e mensagem de erro com a ligação de acessibilidade. */
export function Field({ id, rotulo, erro, children }: FieldProps) {
  return (
    <div className="space-y-3">
      <Label htmlFor={id}>{rotulo}</Label>
      {children}
      <p
        id={`${id}-erro`}
        role={erro ? "alert" : undefined}
        className="min-h-[1.25rem] font-sans text-xs text-destructive"
      >
        {erro}
      </p>
    </div>
  );
}
