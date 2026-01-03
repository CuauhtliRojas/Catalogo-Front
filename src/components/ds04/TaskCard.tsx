import { cn } from "../../lib/cn";
import Chip from "../ds03/Chip";
import Avatar from "../ds03/Avatar";
import IconButton from "../ds03/IconButton";
import Icon from "../ds03/Icon";

type TaskTag = { label: string; tone?: "neutral" | "brand" | "info" | "success" | "warning" | "danger" };

export type TaskCardState = "default" | "hover" | "dragging";

// Catalogo: card de tareas (kanban). Uso: import { TaskCard } from "src/components/ds04";
export default function TaskCard(props: {
  title: string;
  orderId?: string;             // #ORD-88
  showId?: boolean;             // boolean property
  urgent?: boolean;             // priority dot (danger)
  tags?: TaskTag[];
  variant?: "default" | "expanded";
  customFields?: Array<{ k: string; v: string }>;

  showCoverImage?: boolean;     // boolean property
  coverLabel?: string;          // placeholder
  attachments?: number;
  subtasks?: { done: number; total: number };
  hasSubtasks?: boolean;        // boolean property

  assignee?: { name: string; src?: string };
  isBlocked?: boolean;          // boolean property
  forceState?: TaskCardState;   // catálogo
  widthPx?: number;             // 260-300
}) {
  const {
    title,
    orderId,
    showId = true,
    urgent = false,
    tags = [],
    variant = "default",
    customFields = [],
    showCoverImage = false,
    coverLabel = "Plano adjunto",
    attachments = 0,
    subtasks,
    hasSubtasks = true,
    assignee,
    isBlocked = false,
    forceState = "default",
    widthPx = 280,
  } = props;

  // Catalog-only state forcing; actual drag/hover should come from UI state.
  const isHover = forceState === "hover";
  const isDragging = forceState === "dragging";
  const visibleFields = variant === "expanded" ? customFields.slice(0, 6) : [];

  // Border + shadow communicate interaction state and priority.
  const stateCls = isDragging
    ? "border-brand-500 shadow-elevation-3 rotate-[2deg] cursor-grabbing"
    : isHover
    ? "border-neutral-500 shadow-elevation-2 cursor-grab"
    : "border-neutral-700 shadow-elevation-1";

  const blockedCls = isBlocked ? "border-status-danger" : "";

  return (
    <div
      className={cn(
        "rounded-ds-md border bg-neutral-800 p-ds-12",
        stateCls,
        blockedCls,
        "transition-[box-shadow,border-color,transform]"
      )}
      style={{ width: `${widthPx}px` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-ds-12">
        <div className="min-w-0">
          <div className="flex items-center gap-ds-8">
            {showId && orderId ? (
              <span className="font-mono text-caption text-neutral-400">{orderId}</span>
            ) : null}

            {urgent ? <span className="h-2 w-2 rounded-full bg-status-danger" /> : null}

            {isBlocked ? (
              <span className="text-status-danger" title="Blocked: falta material">
                <Icon name="stop" size={16} />
              </span>
            ) : null}
          </div>
        </div>

        <IconButton size="sm" icon={<Icon name="more" />} aria-label="More" />
      </div>

      {/* Body */}
      <div className="mt-ds-12">
        <div className="font-heading text-body-sm text-text-primary">{title}</div>

        {showCoverImage ? (
          <div className="mt-ds-12 overflow-hidden rounded-ds-sm border border-neutral-700 bg-surface-2">
            <div className="h-[120px] w-full" />
            <div className="border-t border-neutral-700 px-ds-12 py-ds-8 text-caption text-text-muted">
              {coverLabel}
            </div>
          </div>
        ) : null}
      </div>

      {/* Tags */}
      {tags.length ? (
        <div className="mt-ds-12 flex flex-wrap gap-[4px]">
          {tags.slice(0, 4).map((t, i) => (
            <Chip key={i} kind="tag" tone={t.tone ?? "neutral"} label={t.label} />
          ))}
          {tags.length > 4 ? <span className="text-caption text-text-muted">+{tags.length - 4}</span> : null}
        </div>
      ) : null}

      {visibleFields.length ? (
        <div className="mt-ds-12 grid gap-ds-8 rounded-ds-sm border border-neutral-700 bg-surface-2 p-ds-12">
          {visibleFields.map((field, i) => (
            <div key={`${field.k}-${i}`} className="flex items-baseline justify-between gap-ds-12">
              <span className="text-caption text-text-muted">{field.k}</span>
              <span className="font-mono text-caption text-text-primary">{field.v}</span>
            </div>
          ))}
        </div>
      ) : null}

      {/* Footer */}
      <div className="mt-ds-12">
        <div className="h-px w-full bg-neutral-700" />

        <div className="mt-ds-12 flex items-center justify-between">
          <div className="flex items-center gap-ds-12 text-neutral-400">
            {attachments > 0 ? (
              <span className="inline-flex items-center gap-ds-8 text-caption">
                <Icon name="clip" size={16} />
                <span className="font-mono">{attachments}</span>
              </span>
            ) : null}

            {hasSubtasks && subtasks ? (
              <span className="inline-flex items-center gap-ds-8 text-caption">
                <Icon name="list" size={16} />
                <span className="font-mono">{subtasks.done}/{subtasks.total}</span>
              </span>
            ) : null}
          </div>

          {assignee ? <Avatar size={24} name={assignee.name} src={assignee.src} /> : null}
        </div>
      </div>
    </div>
  );
}
