import Icon from "./Icon";
import Button from "../ds03/Button";
import { cn } from "../../lib/cn";

// Catalogo: banner de estado global. Uso: import { SystemBanner } from "src/components/ds06";
type Variant = "offline" | "syncing" | "error";

type BannerCopy = {
  tone: "warning" | "info" | "danger";
  icon: "inbox" | "repeat" | "stop";
  title: string;
  subtitle: string;
};

// Copy table is the single source of truth for banner content.
const copy: Record<Variant, BannerCopy> = {
  offline: {
    tone: "warning",
    icon: "inbox",
    title: "Sin conexion",
    subtitle: "No podemos sincronizar cambios. Revisa tu red.",
  },
  syncing: {
    tone: "info",
    icon: "repeat",
    title: "Sincronizando",
    subtitle: "Subiendo cambios pendientes. Puedes seguir trabajando.",
  },
  error: {
    tone: "danger",
    icon: "stop",
    title: "Error de sincronizacion",
    subtitle: "Ocurrio un problema al guardar. Intenta de nuevo.",
  },
};

export default function SystemBanner(props: {
  variant: Variant;
  onRetry?: () => void;
  onClose?: () => void;
}) {
  const { variant, onRetry, onClose } = props;
  const { tone, icon, title, subtitle } = copy[variant];

  // Color bar uses semantic status tokens for instant recognition.
  const barCls =
    tone === "danger"
      ? "bg-status-danger"
      : tone === "warning"
      ? "bg-status-warning"
      : "bg-status-info";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-ds-md border border-neutral-700",
        "bg-neutral-900 text-text-primary shadow-elevation-2"
      )}
      role="status"
    >
      <div className={cn("absolute left-0 top-0 h-full w-1", barCls)} />

      <div className="flex items-start gap-ds-12 px-ds-16 py-ds-12">
        <div className="mt-[2px] rounded-ds-md bg-surface-2 p-[6px] text-text-primary">
          <Icon name={icon} size={20} />
        </div>

        <div className="flex-1">
          <div className="text-body-sm text-text-primary">{title}</div>
          <div className="mt-ds-4 text-caption text-text-secondary">{subtitle}</div>

          {variant === "error" && onRetry ? (
            <div className="mt-ds-8">
              <Button variant="ghost" onClick={onRetry}>
                Reintentar
              </Button>
            </div>
          ) : null}
        </div>

        {onClose ? (
          <button
            type="button"
            className="rounded-ds-md border border-border-default bg-surface-2 p-[6px] text-text-secondary hover:text-text-primary"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <Icon name="close" size={16} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
