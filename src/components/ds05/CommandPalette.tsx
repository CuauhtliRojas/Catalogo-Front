import { useEffect, useMemo, useState } from "react";
import { cn } from "../../lib/cn";
import Icon from "../ds03/Icon";

// Catalogo: command palette (Ctrl+K). Uso: import { CommandPalette } from "src/components/ds05";
type Item = {
  label: string;
  description?: string;
  shortcut?: string; // "↵", "Cmd+P"
};

export default function CommandPalette(props: {
  open: boolean;
  onClose: () => void;
  items: Item[];
}) {
  const { open, onClose, items } = props;

  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  // Fast filter across label + description for quick recall.
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => (i.label + " " + (i.description ?? "")).toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setActive(0);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((x) => Math.min(x + 1, Math.max(filtered.length - 1, 0)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((x) => Math.max(x - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        // Placeholder: wire this to navigation or command execution.
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, filtered.length]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Scrim keeps focus on the command flow and closes on click. */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute left-1/2 top-[20%] -translate-x-1/2 w-[640px] max-w-[calc(100vw-48px)]">
        <div className="overflow-hidden rounded-ds-lg border border-neutral-700 bg-surface-2 shadow-elevation-3">
          {/* Search */}
          <div className="flex items-center gap-ds-12 px-ds-16" style={{ height: "56px" }}>
            <Icon name="search" size={20} className="text-neutral-400" />
            <input
              className={cn(
                "w-full bg-transparent outline-none",
                "font-heading text-h3 text-text-primary placeholder:text-text-muted"
              )}
              placeholder="Qué necesitas hacer?"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              autoFocus
            />
          </div>

          {/* Results */}
          <div className="max-h-[400px] overflow-y-auto border-t border-neutral-700">
            {filtered.length ? (
              filtered.map((it, idx) => {
                const isActive = idx === active;
                return (
                  <div
                    key={it.label}
                    className={cn(
                      "flex items-center justify-between gap-ds-12 px-ds-16 py-ds-12",
                      "border-l-2",
                      isActive ? "bg-brand-500/15 border-l-brand-500" : "border-l-transparent"
                    )}
                    onMouseEnter={() => setActive(idx)}
                  >
                    <div className="min-w-0">
                      <div className="text-body-sm text-text-primary">{it.label}</div>
                      {it.description ? (
                        <div className="mt-[2px] text-caption text-text-muted truncate">
                          {it.description}
                        </div>
                      ) : null}
                    </div>
                    {it.shortcut ? (
                      <div className="font-mono text-caption text-text-muted">{it.shortcut}</div>
                    ) : null}
                  </div>
                );
              })
            ) : (
              <div className="px-ds-16 py-ds-24 text-body-sm text-text-secondary">
                Sin resultados.
              </div>
            )}
          </div>

          {/* Footer hints */}
          <div className="border-t border-neutral-700 bg-neutral-850 px-ds-16 py-ds-10 text-caption text-text-muted">
            ↑↓ para navegar, ↵ para seleccionar, Esc para cerrar
          </div>
        </div>
      </div>
    </div>
  );
}
