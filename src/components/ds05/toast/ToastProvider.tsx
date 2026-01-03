import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { cn } from "../../../lib/cn";
import Icon from "../../ds03/Icon";
import IconButton from "../../ds03/IconButton";
import Button from "../../ds03/Button";

// Catalogo: provider global para toasts. Uso: envuelve App con ToastProvider y usa useToast().
type Variant = "success" | "error" | "warning" | "info";

type Toast = {
  id: string;
  variant: Variant;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
};

type Ctx = {
  push: (t: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<Ctx | null>(null);

export function ToastProvider(props: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const remove = useCallback((id: string) => {
    setToasts((xs) => xs.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = crypto.randomUUID();
    const toast: Toast = { id, durationMs: 4000, ...t };
    setToasts((xs) => [toast, ...xs].slice(0, 4));

    const d = toast.durationMs ?? 4000;
    window.setTimeout(() => remove(id), d);
  }, [remove]);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {props.children}

      {/* Viewport */}
      <div className="fixed bottom-ds-24 right-ds-24 z-[60] grid gap-ds-12">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de ToastProvider");
  return ctx;
}

function ToastItem(props: { toast: Toast; onClose: () => void }) {
  const { toast, onClose } = props;

  const bar =
    toast.variant === "success"
      ? "bg-status-success"
      : toast.variant === "error"
      ? "bg-status-danger"
      : toast.variant === "warning"
      ? "bg-status-warning"
      : "bg-status-info";

  const icon =
    toast.variant === "success"
      ? <Icon name="check" className="text-status-success" />
      : toast.variant === "error"
      ? <Icon name="stop" className="text-status-danger" />
      : toast.variant === "warning"
      ? <Icon name="calendar" className="text-status-warning" />
      : <Icon name="list" className="text-status-info" />;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-ds-md border border-neutral-700 bg-neutral-900",
        "shadow-elevation-2"
      )}
      style={{
        animation: "ds05ToastIn 180ms ease-out",
      }}
    >
      <div className={cn("absolute left-0 top-0 h-full w-[4px]", bar)} />

      <div className="flex items-start gap-ds-12 p-ds-16 pl-[16px]">
        <div className="mt-[2px]">{icon}</div>

        <div className="min-w-0 flex-1">
          <div className="text-body-sm text-text-primary">{toast.title}</div>
          {toast.subtitle ? (
            <div className="mt-[2px] text-caption text-text-muted truncate">
              {toast.subtitle}
            </div>
          ) : null}

          {toast.actionLabel && toast.onAction ? (
            <div className="mt-ds-12">
              <Button
                variant="ghost"
                onClick={() => {
                  toast.onAction?.();
                  onClose();
                }}
              >
                {toast.actionLabel}
              </Button>
            </div>
          ) : null}
        </div>

        <IconButton size="sm" icon={<Icon name="more" />} aria-label="Cerrar" onClick={onClose} />
      </div>

      <style>{`
        @keyframes ds05ToastIn {
          from { transform: translateY(8px); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
