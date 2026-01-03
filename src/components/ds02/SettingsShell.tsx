import type { PropsWithChildren } from "react";
import { cn } from "../../lib/cn";

// Catalogo: layout de ajustes con nav lateral y contenido. Uso: import SettingsShell from "src/components/ds02/SettingsShell";
type SettingsKey = "users" | "billing" | "integrations";

type SettingsItem = {
  key: SettingsKey;
  label: string;
};

// Minimal settings shell: left nav, right content area.
const items: SettingsItem[] = [
  { key: "users", label: "Usuarios" },
  { key: "billing", label: "Facturacion" },
  { key: "integrations", label: "Integraciones" },
];

export default function SettingsShell(props: PropsWithChildren<{
  active?: SettingsKey;
  onSelect?: (key: SettingsKey) => void;
  className?: string;
}>) {
  const { active = "users", onSelect, className, children } = props;

  return (
    <div className={cn("grid grid-cols-[240px_1fr] gap-ds-24", className)}>
      {/* Navigation list uses brand highlight to match DS tokens. */}
      <nav className="grid gap-ds-8">
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect?.(item.key)}
              className={cn(
                "flex items-center rounded-ds-md px-ds-12 py-ds-8",
                "border border-transparent text-body-sm",
                isActive
                  ? "bg-[rgba(217,137,18,0.15)] border-l-2 border-brand-500 text-text-primary"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text-primary"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="min-h-[200px] rounded-ds-lg border border-border-subtle bg-surface-1 p-ds-16">
        {children ? (
          children
        ) : (
          <div className="text-body-sm text-text-muted">Selecciona una opcion.</div>
        )}
      </div>
    </div>
  );
}
