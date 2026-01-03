import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

// Catalogo: boton de icono para toolbars. Uso: import { DSIconButton } from "src/components/ds03";
type Size = "sm" | "md";
type ForceState = "default" | "hover" | "pressed" | "disabled";

export default function IconButton(props: ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: Size;
  icon: ReactNode;
  forceState?: ForceState;
}) {
  const { size = "md", icon, forceState = "default", className, disabled, ...rest } = props;
  const isDisabled = disabled || forceState === "disabled";

  const wh = size === "sm" ? "h-8 w-8" : "h-10 w-10"; // 32 / 40
  const forced =
    forceState === "hover" ? "brightness-110" : forceState === "pressed" ? "brightness-90" : "";

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-ds-md border border-border-default",
        "bg-surface-2 text-text-primary hover:border-border-focus hover:bg-surface-1",
        "transition-[filter,background-color,border-color,color,opacity]",
        wh,
        forced,
        isDisabled ? "opacity-40 pointer-events-none" : "",
        className
      )}
      disabled={isDisabled}
      {...rest}
    >
      {icon}
    </button>
  );
}
