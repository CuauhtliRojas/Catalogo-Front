import { cn } from "../../lib/cn";
import Checkbox from "../ds03/Checkbox";
import Avatar from "../ds03/Avatar";
import Chip from "../ds03/Chip";
import IconButton from "../ds03/IconButton";
import Icon from "../ds03/Icon";

type TaskTag = { label: string; tone?: "neutral" | "brand" | "info" | "success" | "warning" | "danger" };

export type TaskRowState = "default" | "hover" | "selected" | "completed";

// Catalogo: fila de tareas (lista). Uso: import { TaskRow } from "src/components/ds04";
export default function TaskRow(props: {
  title: string;
  subtitle?: string;
  taskId?: string;            // #MAD-204
  showId?: boolean;           // boolean property
  showDragHandle?: boolean;   // optional
  tags?: TaskTag[];           // Corte, Lijado...
  checked?: boolean;
  onCheckedChange?: (v: boolean) => void;

  priority?: "P1" | "P2" | "P3" | "P4";
  dependencyBlocked?: boolean;
  isRecurring?: boolean;

  dueDate?: Date;
  subtasks?: { done: number; total: number };
  hasSubtasks?: boolean;      // boolean property
  assignee?: { name: string; src?: string };

  isBlocked?: boolean;        // boolean property
  forceState?: TaskRowState;  // catálogo (simular hover/selected/completed)
  alternate?: boolean;        // alternar bg neutral/900 vs transparente
}) {
  const {
    title,
    subtitle,
    taskId,
    showId = true,
    showDragHandle = false,
    tags = [],
    checked = false,
    onCheckedChange,
    priority,
    dependencyBlocked = false,
    isRecurring = false,
    dueDate,
    subtasks,
    hasSubtasks = true,
    assignee,
    isBlocked = false,
    forceState = "default",
    alternate = false,
  } = props;

  // Catalog-only state forcing; app state should drive these props instead.
  const isCompleted = forceState === "completed";
  const isSelected = forceState === "selected";
  const isHover = forceState === "hover";

  const dueTone = getDueTone(dueDate);
  const dueText = dueDate ? formatDueShort(dueDate) : null;

  const baseBg = alternate ? "bg-neutral-900" : "bg-transparent";

  // Visual priority is communicated through the left border.
  const stateCls = isSelected
    ? "bg-brand-500/10"
    : isHover
    ? "bg-neutral-800"
    : "";

  const priorityCls =
    priority === "P1"
      ? "border-l-status-danger"
      : priority === "P2"
      ? "border-l-status-warning"
      : priority === "P3"
      ? "border-l-status-info"
      : priority === "P4"
      ? "border-l-neutral-600"
      : "border-l-transparent";

  const blockedCls = isBlocked ? "border-l-status-danger" : "";
  const completedCls = isCompleted ? "opacity-50" : "";

  return (
    <div
      className={cn(
        "flex items-center gap-ds-16 px-ds-16 py-ds-8 min-h-[48px]",
        "border-l-2 border-border-subtle",
        baseBg,
        stateCls,
        priorityCls,
        blockedCls,
        completedCls,
        "transition-[background-color,border-color,opacity]"
      )}
    >
      {/* Left slot */}
      <div className="flex items-center gap-ds-12">
        {showDragHandle ? (
          <span className="text-neutral-600">
            <Icon name="grip" />
          </span>
        ) : null}

        <Checkbox
          checked={checked}
          onChange={(v) => onCheckedChange?.(v)}
          disabled={!onCheckedChange}
        />

        {showId && taskId ? (
          <span className="font-mono text-mono text-neutral-500">{taskId}</span>
        ) : null}

        {dependencyBlocked ? (
          <span className="text-status-danger" title="Blocked: dependencia">
            <Icon name="link-break" />
          </span>
        ) : null}

        {isBlocked ? (
          <span className="text-status-danger" title="Blocked: falta material">
            <Icon name="stop" />
          </span>
        ) : null}
      </div>

      {/* Middle slot */}
      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "truncate font-body text-body text-text-primary",
            isCompleted ? "line-through text-text-muted" : ""
          )}
        >
          {title}
        </div>

        <div className="mt-[2px] flex min-w-0 items-center gap-ds-12">
          {subtitle ? (
            <div className="truncate text-body-sm text-text-secondary">{subtitle}</div>
          ) : null}

          {tags.length ? (
            <div className="hidden md:flex items-center gap-[4px] min-w-0 scale-[0.85] origin-left">
              {tags.slice(0, 3).map((t, i) => (
                <Chip key={i} kind="tag" tone={t.tone ?? "neutral"} label={t.label} />
              ))}
              {tags.length > 3 ? (
                <span className="text-caption text-text-muted">+{tags.length - 3}</span>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* Right slot */}
      <div className="flex items-center gap-ds-16">
        {dueText ? (
          <div className={cn("flex items-center gap-ds-8 text-body-sm", dueTone)}>
            <Icon name="calendar" />
            {isRecurring ? <Icon name="repeat" className="text-text-muted" /> : null}
            <span>{dueText}</span>
          </div>
        ) : null}

        {hasSubtasks && subtasks ? (
          <div className="flex items-center gap-ds-8 text-body-sm text-neutral-400">
            <Icon name="list" />
            <span className="font-mono">{subtasks.done}/{subtasks.total}</span>
          </div>
        ) : null}

        {assignee ? <Avatar size={24} name={assignee.name} src={assignee.src} /> : null}

        <IconButton
          size="sm"
          icon={<Icon name="more" />}
          aria-label="More"
        />
      </div>
    </div>
  );
}

function formatDueShort(d: Date) {
  const fmt = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "2-digit" });
  // Ej: "vie 24" / "mié 03"
  return fmt.format(d).replace(".", "");
}

function getDueTone(d?: Date) {
  if (!d) return "text-neutral-400";

  const today = stripTime(new Date());
  const due = stripTime(d);

  if (due.getTime() < today.getTime()) return "text-status-danger";
  if (due.getTime() === today.getTime()) return "text-status-warning";
  return "text-neutral-400";
}

function stripTime(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
