import { useEffect } from "react";
import { cn } from "../../lib/cn";
import IconButton from "../ds03/IconButton";
import Icon from "../ds03/Icon";
import Button from "../ds03/Button";

type Size = "sm" | "md";

// Catalogo: modal base. Uso: import { BaseModal } from "src/components/ds05";
export default function BaseModal(props: {
  open: boolean;
  onClose: () => void;

  size?: Size;
  title: string;
  description?: string;

  children?: React.ReactNode;

  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;

  destructive?: boolean;
  blur?: boolean; // blur 4px (backdrop-blur-sm)
}) {
  const {
    open,
    onClose,
    size = "sm",
    title,
    description,
    children,
    confirmLabel = "Confirmar",
    cancelLabel = "Cancelar",
    onConfirm,
    destructive,
    blur = true,
  } = props;

  useEffect(() => {
    if (!open) return;
    // Escape should always close modals for keyboard users.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  // Width tokens align with catalog sizes (400/600).
  const w = size === "md" ? "w-[600px]" : "w-[400px]";

  return (
    <div className="fixed inset-0 z-50">
      {/* Scrim */}
      <div
        className={cn(
          "absolute inset-0 bg-black/60",
          blur ? "backdrop-blur-sm" : ""
        )}
        onClick={onClose}
      />

      {/* Container */}
      <div className="absolute inset-0 grid place-items-center px-ds-24">
        <div
          className={cn(
            "relative overflow-hidden rounded-ds-lg border border-neutral-700 shadow-elevation-3",
            "bg-surface-2",
            w,
            "max-w-[calc(100vw-48px)]"
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-ds-16 px-ds-24 pt-ds-24 pb-ds-16">
            <div className="min-w-0">
              <div className="font-heading text-h3 text-text-primary">{title}</div>
              {description ? (
                <div className="mt-ds-8 text-body-sm text-text-secondary">{description}</div>
              ) : null}
            </div>

            <IconButton
              size="sm"
              icon={<Icon name="more" />} // puedes cambiar a "X" si agregas icono
              aria-label="Cerrar"
              onClick={onClose}
              title="Cerrar"
            />
          </div>

          {/* Body */}
          <div className="px-ds-24 pb-ds-24">
            {children ? children : null}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-ds-12 border-t border-neutral-700 bg-neutral-850 px-ds-24 py-ds-16">
            <Button variant="secondary" onClick={onClose}>
              {cancelLabel}
            </Button>
            <Button
              variant={destructive ? "destructive" : "primary"}
              onClick={() => {
                onConfirm?.();
                onClose();
              }}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
