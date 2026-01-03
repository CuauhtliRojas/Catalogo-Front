import { cn } from "../../lib/cn";
import Icon from "./Icon";

// Catalogo: campo de busqueda para topbars o filtros. Uso: import { DSSearchField } from "src/components/ds03";
export default function SearchField(props: {
  placeholder?: string;
  badgeText?: string; // Ctrl+K / ⌘K
}) {
  const { placeholder = "Buscar orden, cliente o ID...", badgeText = "Ctrl+K" } = props;

  return (
    <div className="flex items-center gap-ds-12 rounded-ds-md border border-[var(--input-border)] bg-[var(--input-bg)] px-ds-16 py-[10px]">
      <Icon name="search" className="text-neutral-400" />
      <input
        className={cn(
          "min-w-0 flex-1 bg-transparent outline-none",
          "text-text-primary placeholder:text-text-muted",
          "font-body text-body"
        )}
        placeholder={placeholder}
      />
      <span className="rounded-full bg-surface-2 px-ds-12 py-[6px] font-mono text-[11px] text-text-secondary border border-border-subtle">
        {badgeText}
      </span>
    </div>
  );
}
