import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap font-sans text-label uppercase tracking-label transition-all duration-250 ease-out disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        /* Botão de borda fina, o padrão do estúdio */
        outline:
          "border border-ink/25 text-ink hover:border-earth hover:text-earth",
        solid: "bg-ink text-paper hover:bg-earth",
        ghost: "text-stone hover:text-ink",
        /* Link sublinhado, para CTAs discretos */
        underline:
          "border-b border-ink/30 pb-1 text-ink hover:border-earth hover:text-earth",
      },
      size: {
        sm: "h-9 px-5",
        md: "h-12 px-8",
        lg: "h-14 px-10",
        none: "",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
