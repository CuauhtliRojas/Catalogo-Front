import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

// Catalogo: tooltip para micro-ayuda. Uso: import { DSTooltip } from "src/components/ds03";
export default function Tooltip(props: {
  content: string;
  children: ReactNode;
  side?: "top" | "bottom";
}) {
  const { content, children, side = "top" } = props;

  return (
    <span className="relative inline-flex group">
      {children}
      <span
        className={cn(
          "pointer-events-none absolute z-50 whitespace-nowrap",
          "rounded-ds-md border px-ds-12 py-[6px]",
          "bg-[var(--tooltip-bg)] text-[11px] text-[var(--tooltip-text)] border-[var(--tooltip-border)]",
          "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition",
          side === "top"
            ? "bottom-full mb-ds-8 left-1/2 -translate-x-1/2"
            : "top-full mt-ds-8 left-1/2 -translate-x-1/2"
        )}
      >
        {content}
      </span>
    </span>
  );
}
