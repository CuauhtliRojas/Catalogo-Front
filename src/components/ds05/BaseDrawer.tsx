import { useEffect } from "react";
import { cn } from "../../lib/cn";
import IconButton from "../ds03/IconButton";
import Icon from "../ds03/Icon";
import Button from "../ds03/Button";
import Chip from "../ds03/Chip";
import Avatar from "../ds03/Avatar";
import TextField from "../ds03/TextField";

type Width = "default" | "extended";

// Catalogo: drawer de detalle. Uso: import { BaseDrawer } from "src/components/ds05";
export default function BaseDrawer(props: {
  open: boolean;
  onClose: () => void;
  width?: Width;

  breadcrumb?: string;
  taskId?: string;

  title: string;
  statusLabel?: string; // Chip
  assignee?: { name: string; src?: string };

  specs?: Array<{ k: string; v: string }>;
  description?: string;

  attachments?: Array<{ name: string; type: "pdf" | "jpg" | "png" }>;
  subtasks?: Array<{ label: string; done: boolean }>;

  activity?: Array<{ who: string; text: string; when: string }>;
}) {
  const {
    open,
    onClose,
    width = "default",
    breadcrumb = "Proyecto > Área",
    taskId = "#MAD-104",
    title,
    statusLabel = "En Corte",
    assignee,
    specs = [],
    description,
    attachments = [],
    subtasks = [],
    activity = [],
  } = props;

  useEffect(() => {
    if (!open) return;
    // Escape should close the drawer to match modal behavior.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  // Width tokens align with catalog sizes (420/600).
  const w = width === "extended" ? "w-[600px]" : "w-[420px]";

  return (
    <div className="fixed inset-0 z-50">
      {/* click-catcher */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <aside
        className={cn(
          "absolute right-0 top-0 h-screen",
          w,
          "max-w-[calc(100vw-24px)]",
          "bg-surface-1 border-l border-neutral-700 shadow-elevation-3"
        )}
        role="complementary"
        aria-label="Drawer"
      >
        {/* Sticky Header keeps context while scrolling. */}
        <div className="sticky top-0 z-10 border-b border-neutral-700 bg-surface-1">
          <div className="px-ds-16 py-ds-12">
            <div className="flex items-center justify-between gap-ds-12">
              <div className="min-w-0">
                <div className="text-caption text-text-muted truncate">{breadcrumb}</div>
                <div className="mt-[2px] flex items-center gap-ds-12">
                  <span className="font-mono text-caption text-neutral-500">{taskId}</span>
                </div>
              </div>

              <div className="flex items-center gap-ds-8">
                <Button variant="ghost">Share</Button>
                <IconButton size="sm" icon={<Icon name="more" />} aria-label="Menu" />
                <IconButton size="sm" icon={<Icon name="more" />} aria-label="Cerrar" onClick={onClose} />
              </div>
            </div>
          </div>
        </div>

        {/* Body scroll contains all content blocks. */}
        <div className="h-[calc(100vh-140px)] overflow-y-auto px-ds-16 py-ds-16">
          {/* Hero */}
          <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
            <div className="font-heading text-h3 text-text-primary">{title}</div>

            <div className="mt-ds-12 flex flex-wrap items-center gap-ds-12">
              <Chip kind="tag" tone="info" label={statusLabel} />
              {assignee ? (
                <div className="flex items-center gap-ds-12">
                  <Avatar size={24} name={assignee.name} src={assignee.src} />
                  <span className="text-body-sm text-text-secondary">{assignee.name}</span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Specs */}
          {specs.length ? (
            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Specs (Mono)</div>
              <div className="mt-ds-12 grid grid-cols-3 gap-ds-12">
                {specs.map((s, i) => (
                  <div key={i} className="rounded-ds-md border border-border-default bg-surface-1 p-ds-12">
                    <div className="text-caption text-text-muted">{s.k}</div>
                    <div className="mt-ds-8 font-mono text-mono text-text-primary">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Description */}
          {description ? (
            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Descripción</div>
              <div className="mt-ds-12 text-body-sm text-text-secondary">{description}</div>
            </div>
          ) : null}

          {/* Attachments */}
          {attachments.length ? (
            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Adjuntos</div>
              <div className="mt-ds-12 grid gap-ds-12">
                {attachments.map((a, i) => (
                  <div key={i} className="flex items-center justify-between rounded-ds-md border border-border-default bg-surface-1 p-ds-12">
                    <div className="flex items-center gap-ds-12 min-w-0">
                      <div className="h-10 w-10 rounded-ds-md border border-border-subtle bg-surface-2" />
                      <div className="min-w-0">
                        <div className="truncate text-body-sm text-text-primary">{a.name}</div>
                        <div className="text-caption text-text-muted">{a.type.toUpperCase()}</div>
                      </div>
                    </div>
                    <Icon name="clip" className="text-neutral-400" />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Subtasks */}
          {subtasks.length ? (
            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Subtareas</div>
              <div className="mt-ds-12 grid gap-ds-8">
                {subtasks.map((t, i) => (
                  <div key={i} className="flex items-center justify-between rounded-ds-md border border-border-default bg-surface-1 px-ds-12 py-ds-10">
                    <span className={cn("text-body-sm", t.done ? "text-text-muted line-through" : "text-text-secondary")}>
                      {t.label}
                    </span>
                    <Icon name="check" className={cn(t.done ? "text-status-success" : "text-neutral-600")} />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Activity Feed */}
          {activity.length ? (
            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Actividad</div>
              <div className="mt-ds-12 grid gap-ds-12">
                {activity.map((a, i) => (
                  <div key={i} className="rounded-ds-md border border-border-default bg-surface-1 p-ds-12">
                    <div className="flex items-center justify-between gap-ds-12">
                      <div className="text-body-sm text-text-primary">{a.who}</div>
                      <div className="text-caption text-text-muted">{a.when}</div>
                    </div>
                    <div className="mt-ds-8 text-body-sm text-text-secondary">{a.text}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="h-ds-24" />
        </div>

        {/* Sticky Footer (comment input) */}
        <div className="sticky bottom-0 border-t border-neutral-700 bg-surface-1 px-ds-16 py-ds-12">
          <div className="flex items-end gap-ds-12">
            <div className="flex-1">
              <TextField
                label="Comentario"
                placeholder="Escribir comentario..."
                helperText=""
                forceState="default"
              />
            </div>
            <Button variant="primary">Enviar</Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
