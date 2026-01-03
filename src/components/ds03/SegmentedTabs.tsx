import { cn } from "../../lib/cn";

// Catalogo: tabs segmentados para cambiar vistas. Uso: import { DSSegmentedTabs } from "src/components/ds03";
export default function SegmentedTabs(props: {
  value: string;
  onChange: (v: string) => void;
  items: Array<{ value: string; label: string }>;
}) {
  const { value, onChange, items } = props;

  return (
    <div className="inline-flex rounded-full border border-border-subtle bg-[var(--segmented-bg)] p-[4px]">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            onClick={() => onChange(it.value)}
            className={cn(
              "rounded-full px-ds-16 py-[8px] text-body-sm transition-colors",
              active
                ? "bg-[var(--segmented-active-bg)] text-text-primary shadow-elevation-1"
                : "text-neutral-400 hover:text-text-primary"
            )}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
