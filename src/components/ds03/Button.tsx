import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "destructive";
type Size = "sm" | "md" | "lg";
type ForceState = "default" | "hover" | "pressed" | "disabled";

export type DSButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  forceState?: ForceState; // solo para el Catálogo DS (simular hover/pressed)
};

// Catalogo: boton base. Uso: import { DSButton } from "src/components/ds03";
export default function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  forceState = "default",
  className,
  disabled,
  ...rest
}: DSButtonProps) {
  const isDisabled = disabled || forceState === "disabled";

  const base =
    "inline-flex items-center justify-center gap-ds-8 select-none " +
    "rounded-ds-md border font-body text-body-sm " +
    "transition-[filter,background-color,border-color,color,opacity]";

  const sizeCls =
    size === "sm"
      ? "px-ds-12 py-[8px]"
      : size === "lg"
      ? "px-ds-24 py-[12px]"
      : "px-ds-16 py-[10px]";

  const variantCls =
    variant === "primary"
      ? "bg-action-primary text-action-primary-fg border-transparent hover:brightness-110 active:brightness-90"
      : variant === "secondary"
      ? "bg-action-secondary text-neutral-50 border-neutral-500 hover:brightness-110 active:brightness-90"
      : variant === "ghost"
      ? "bg-transparent text-brand-400 border-transparent hover:bg-surface-2"
      : "bg-status-danger text-neutral-0 border-transparent hover:brightness-110 active:brightness-90";

  const forced =
    forceState === "hover" ? "brightness-110" : forceState === "pressed" ? "brightness-90" : "";

  const disabledCls = isDisabled ? "opacity-40 pointer-events-none" : "";

  return (
    <button
      className={cn(base, sizeCls, variantCls, forced, disabledCls, className)}
      disabled={isDisabled}
      {...rest}
    >
      {leftIcon ? <span className="inline-flex">{leftIcon}</span> : null}
      <span className="whitespace-nowrap">{rest.children}</span>
      {rightIcon ? <span className="inline-flex">{rightIcon}</span> : null}
    </button>
  );
}
