import { cn } from "../../lib/cn";

// Catalogo: input base con estados forzados. Uso: import { DSTextField } from "src/components/ds03";
type ForceState = "default" | "focus" | "error" | "disabled";

export default function TextField(props: {
  label: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  value?: string;
  onChange?: (v: string) => void;
  mono?: boolean; // para medidas / números
  forceState?: ForceState; // catálogo
}) {
  const {
    label,
    placeholder,
    helperText,
    errorText,
    value,
    onChange,
    mono,
    forceState = "default",
  } = props;

  // Catalog-only state forcing keeps examples deterministic.
  const disabled = forceState === "disabled";
  const isError = forceState === "error" || Boolean(errorText);
  const isFocus = forceState === "focus";

  const border = isError
    ? "border-[var(--input-border-error)]"
    : isFocus
    ? "border-[var(--input-border-focus)]"
    : "border-[var(--input-border)]";

  const bg = isFocus ? "bg-[var(--input-bg-focus)]" : "bg-[var(--input-bg)]";

  return (
    <div className="grid gap-ds-8">
      <label className="text-body-sm text-text-secondary">{label}</label>
      <input
        className={cn(
          "w-full rounded-ds-md border px-ds-16 py-[10px]",
          "text-text-primary placeholder:text-text-muted",
          "outline-none transition-[background-color,border-color,opacity]",
          bg,
          border,
          mono ? "font-mono text-mono" : "font-body text-body",
          disabled ? "opacity-40 pointer-events-none" : ""
        )}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
      />
      {isError ? (
        <div className="text-caption text-status-danger">{errorText ?? "Error"}</div>
      ) : helperText ? (
        <div className="text-caption text-text-muted">{helperText}</div>
      ) : null}
    </div>
  );
}
