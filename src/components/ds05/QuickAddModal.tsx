import { useEffect, useMemo, useState } from "react";
import { cn } from "../../lib/cn";
import Button from "../ds03/Button";

// Catalogo: modal de alta rapida. Uso: import { QuickAddModal } from "src/components/ds05";
type Token = { text: string; className?: string };

type Variant = "date" | "project" | "mention" | "priority";

type TokenStyle = Record<Variant, string>;

const tokenStyle: TokenStyle = {
  date: "text-status-warning bg-[var(--chip-warning-bg)]",
  project: "text-[var(--tag-indigo)] bg-[var(--tag-indigo-bg)]",
  mention: "text-[var(--tag-cyan)] bg-[var(--tag-cyan-bg)]",
  priority: "text-status-danger bg-[var(--chip-danger-bg)]",
};

const tokenRegex = /(#[A-Za-z0-9_-]+|@[A-Za-z0-9_-]+|\\bP[1-4]\\b|\\b(hoy|manana|lunes|martes|miercoles|jueves|viernes|sabado|domingo)\\b)/gi;

function tokenize(value: string): Token[] {
  const out: Token[] = [];
  let lastIndex = 0;

  for (const match of value.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      out.push({ text: value.slice(lastIndex, idx) });
    }

    const raw = match[0];
    let kind: Variant | null = null;

    if (raw.startsWith("#")) kind = "project";
    else if (raw.startsWith("@")) kind = "mention";
    else if (/^P[1-4]$/i.test(raw)) kind = "priority";
    else kind = "date";

    out.push({ text: raw, className: tokenStyle[kind] });
    lastIndex = idx + raw.length;
  }

  if (lastIndex < value.length) {
    out.push({ text: value.slice(lastIndex) });
  }

  return out.length ? out : [{ text: "" }];
}

function appendToken(value: string, token: string) {
  const next = value.trim().length ? value + " " + token : token;
  return next + " ";
}

export default function QuickAddModal(props: { open: boolean; onClose: () => void }) {
  const { open, onClose } = props;
  const [value, setValue] = useState("");

  const tokens = useMemo(() => tokenize(value), [value]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute left-1/2 top-[18%] -translate-x-1/2 w-[680px] max-w-[calc(100vw-48px)]">
        <div className="overflow-hidden rounded-ds-lg border border-neutral-700 bg-surface-2 shadow-elevation-3">
          <div className="border-b border-neutral-700 px-ds-16 py-ds-12">
            <div className="text-body-sm text-text-secondary">Quick Add</div>
          </div>

          <div className="px-ds-16 py-ds-16">
            <div className="relative min-h-[140px] rounded-ds-md border border-neutral-700 bg-neutral-900">
              <pre
                className={cn(
                  "pointer-events-none min-h-[140px] whitespace-pre-wrap break-words",
                  "px-ds-16 py-ds-12 font-body text-body text-text-primary"
                )}
              >
                {value.length === 0 ? (
                  <span className="text-text-muted">Escribe una tarea rapida...</span>
                ) : (
                  tokens.map((t, i) => (
                    <span key={`${t.text}-${i}`} className={t.className ? cn("rounded-[2px]", t.className) : undefined}>
                      {t.text}
                    </span>
                  ))
                )}
              </pre>

              <textarea
                className={cn(
                  "absolute inset-0 h-full w-full resize-none",
                  "bg-transparent px-ds-16 py-ds-12",
                  "font-body text-body text-transparent caret-[var(--text-primary)]",
                  "outline-none"
                )}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Escribe una tarea rapida..."
                autoFocus
              />
            </div>

            <div className="mt-ds-12 flex flex-wrap gap-ds-8">
              <Button variant="secondary" onClick={() => setValue((v) => appendToken(v, "@"))}>
                Asignar
              </Button>
              <Button variant="secondary" onClick={() => setValue((v) => appendToken(v, "hoy"))}>
                Fecha
              </Button>
              <Button variant="secondary" onClick={() => setValue((v) => appendToken(v, "#Proyecto"))}>
                Proyecto
              </Button>
              <Button variant="secondary" onClick={() => setValue((v) => appendToken(v, "P1"))}>
                Prioridad
              </Button>
            </div>
          </div>

          <div className="border-t border-neutral-700 bg-neutral-850 px-ds-16 py-ds-12">
            <div className="flex items-center justify-end gap-ds-12">
              <Button variant="secondary" onClick={onClose}>
                Cancelar
              </Button>
              <Button variant="primary" onClick={onClose}>
                Crear
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
