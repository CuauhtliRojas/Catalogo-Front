import { cn } from "../../lib/cn";
import Icon from "./Icon";

// Catalogo: input binario. Uso: import { DSCheckbox } from "src/components/ds03";
export default function Checkbox(props: {
  label?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  const { label, checked, onChange, disabled } = props;

  return (
    <button
      type="button"
      className={cn("inline-flex items-center gap-ds-12", disabled ? "opacity-40 pointer-events-none" : "")}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center",
          "rounded-ds-sm border",
          checked ? "bg-action-primary border-action-primary text-action-primary-fg" : "bg-surface-2 border-border-default text-transparent"
        )}
      >
        {checked ? <Icon name="check" size={16} className="text-action-primary-fg" /> : null}
      </span>
      {label ? <span className="text-body-sm text-text-secondary">{label}</span> : null}
    </button>
  );
}
