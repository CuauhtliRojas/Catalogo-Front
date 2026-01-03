import { cn } from "../../lib/cn";

// Catalogo: switch binario para preferencias. Uso: import { DSSwitch } from "src/components/ds03";
export default function Switch(props: {
  label?: string;
  value: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  const { label, value, onChange, disabled } = props;

  return (
    <button
      type="button"
      className={cn("inline-flex items-center gap-ds-12", disabled ? "opacity-40 pointer-events-none" : "")}
      onClick={() => onChange(!value)}
      role="switch"
      aria-checked={value}
    >
      <span
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full border transition-colors",
          value ? "bg-action-primary border-action-primary" : "bg-surface-2 border-border-default"
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 rounded-full bg-neutral-0 transition-transform",
            value ? "translate-x-5" : "translate-x-1"
          )}
        />
      </span>
      {label ? <span className="text-body-sm text-text-secondary">{label}</span> : null}
    </button>
  );
}
