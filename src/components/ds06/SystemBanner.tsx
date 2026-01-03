import { cn } from "../../lib/cn";
import Icon from "./Icon";

export default function SystemBanner(props: {
  title: string;
  subtitle?: string;
  tone: "info" | "warning" | "danger";
  icon: any;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
}) {
  const { title, subtitle, tone, icon, actionLabel, onAction, onClose } = props;

  const bar =
    tone === "danger" ? "bg-status-danger" :
    tone === "warning" ? "bg-status-warning" :
    "bg-status-info";

  return (
    <div className="relative overflow-hidden rounded-ds-md border border-neutral-700 bg-neutral-900 shadow-elevation-2">
      <div className={cn("absolute left-0 top-0 h-full w-[4px]", bar)} />
      <div className="flex items-start gap-ds-12 p-ds-16 pl-[16px]">
        <div className="mt-[2px] text-neutral-400">
          <Icon name={icon} size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-body-sm text-text-primary">{title}</div>
          {subtitle ? <div className="mt-[2px] text-caption text-text-muted">{subtitle}</div> : null}

          {actionLabel && onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="mt-ds-12 text-body-sm text-brand-400 hover:brightness-110"
            >
              {actionLabel}
            </button>
          ) : null}
        </div>

        {onClose ? (
          <button type="button" onClick={onClose} className="text-neutral-400 hover:text-text-primary">
            <Icon name="close" size={20} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
