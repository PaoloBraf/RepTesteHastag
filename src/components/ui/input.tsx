import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full border-0 border-b border-sand bg-transparent pb-3 pt-2 font-sans text-base text-ink placeholder:text-stone/60",
        "transition-colors duration-250 ease-out focus:border-earth focus:outline-none focus:ring-0",
        "aria-[invalid=true]:border-destructive",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
