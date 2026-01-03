import { cn } from "../../lib/cn";

// Catalogo: barra de progreso. Uso: import { DSProgressBar } from "src/components/ds03";
type ProgressBarProps = {
  value: number;
  showLabel?: boolean;
  className?: string;
};

export default function ProgressBar({ value, showLabel = true, className }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={cn("grid gap-ds-8", className)}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-700">
        <div className="h-full bg-brand-500" style={{ width: `${pct}%` }} />
      </div>
      {showLabel ? <div className="text-caption text-text-secondary">{pct}%</div> : null}
    </div>
  );
}
