import { cn } from "../../lib/cn";
import Icon from "./Icon";
import type { Tone } from "./status";

// Catalogo: pill semantico para estado/prioridad. Uso: import { StatusPill } from "src/components/ds06";
// Map tone to tokenized background + text color.
function toneToClasses(tone: Tone) {
  switch (tone) {
    case "success":
      return "bg-[var(--chip-success-bg)] text-status-success";
    case "warning":
      return "bg-[var(--chip-warning-bg)] text-status-warning";
    case "danger":
      return "bg-[var(--chip-danger-bg)] text-status-danger";
    case "info":
      return "bg-[var(--chip-info-bg)] text-status-info";
    case "brand":
      return "bg-[rgba(217,137,18,0.18)] text-text-primary";
    default:
      return "bg-surface-2 text-text-secondary";
  }
}

export default function StatusPill(props: {
  label: string;
  tone: Tone;
  icon?: any; // IconName (string) compatible
  size?: "sm" | "md";
}) {
  const { label, tone, icon, size = "md" } = props;

  // Size variants keep pills consistent across dense vs default UIs.
  const pad = size === "sm" ? "px-ds-12 py-[4px]" : "px-ds-12 py-[6px]";
  const text = size === "sm" ? "text-[11px]" : "text-caption";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-ds-8 rounded-full border border-border-subtle",
        pad,
        text,
        toneToClasses(tone)
      )}
    >
      {icon ? <Icon name={icon} size={16} className="opacity-90" /> : null}
      {label}
    </span>
  );
}
