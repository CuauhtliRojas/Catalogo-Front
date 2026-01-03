import { cn } from "../../lib/cn";

// Catalogo: chip para estado/etiqueta. Uso: import { DSChip } from "src/components/ds03";
type ChipKind = "status" | "priority" | "tag";
type Status = "todo" | "in-progress" | "done" | "blocked";
type Priority = "high" | "medium" | "low";
type Tone =
  | "neutral"
  | "brand"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "tag-purple"
  | "tag-cyan"
  | "tag-pink"
  | "tag-indigo"
  | "tag-teal"
  | "tag-sky"
  | "tag-rose"
  | "tag-mint";

export default function Chip(props: {
  kind: ChipKind;
  value?: Status | Priority;
  tone?: Tone; // solo aplica a kind="tag"
  label: string;
}) {
  const { kind, value, tone = "neutral", label } = props;

  const statusCls =
    value === "todo"
      ? "bg-[var(--chip-todo-bg)] text-text-primary"
      : value === "in-progress"
      ? "bg-[var(--chip-info-bg)] text-status-info"
      : value === "done"
      ? "bg-[var(--chip-success-bg)] text-status-success"
      : "bg-[var(--chip-danger-bg)] text-status-danger";

  const priorityCls =
    value === "high"
      ? "bg-[var(--priority-high-bg)] text-status-danger"
      : value === "medium"
      ? "bg-[var(--priority-medium-bg)] text-status-warning"
      : "bg-[var(--priority-low-bg)] text-text-secondary";

  const tagCls =
    tone === "brand"
      ? "bg-[rgba(217,137,18,0.18)] text-text-primary"
      : tone === "info"
      ? "bg-[var(--chip-info-bg)] text-status-info"
      : tone === "success"
      ? "bg-[var(--chip-success-bg)] text-status-success"
      : tone === "warning"
      ? "bg-[var(--chip-warning-bg)] text-status-warning"
      : tone === "danger"
      ? "bg-[var(--chip-danger-bg)] text-status-danger"
      : tone === "tag-purple"
      ? "bg-[var(--tag-purple-bg)] text-[var(--tag-purple)]"
      : tone === "tag-cyan"
      ? "bg-[var(--tag-cyan-bg)] text-[var(--tag-cyan)]"
      : tone === "tag-pink"
      ? "bg-[var(--tag-pink-bg)] text-[var(--tag-pink)]"
      : tone === "tag-indigo"
      ? "bg-[var(--tag-indigo-bg)] text-[var(--tag-indigo)]"
      : tone === "tag-teal"
      ? "bg-[var(--tag-teal-bg)] text-[var(--tag-teal)]"
      : tone === "tag-sky"
      ? "bg-[var(--tag-sky-bg)] text-[var(--tag-sky)]"
      : tone === "tag-rose"
      ? "bg-[var(--tag-rose-bg)] text-[var(--tag-rose)]"
      : tone === "tag-mint"
      ? "bg-[var(--tag-mint-bg)] text-[var(--tag-mint)]"
      : "bg-surface-2 text-text-secondary";

  const cls = kind === "status" ? statusCls : kind === "priority" ? priorityCls : tagCls;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-ds-12 py-[6px]",
        "text-caption border border-border-subtle",
        cls
      )}
    >
      {label}
    </span>
  );
}
