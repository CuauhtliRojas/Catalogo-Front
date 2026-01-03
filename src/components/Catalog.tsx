// Catalogo: tabla de contenidos para navegar secciones. Uso: import Catalog from "src/components/Catalog";
type CatalogItem = { label: string; href: string; hint?: string };

export default function Catalog(props: { title?: string; items: CatalogItem[] }) {
  return (
    <div className="rounded-ds-lg border border-border-subtle bg-surface-1 p-ds-24 shadow-elevation-1">
      <div className="flex items-baseline justify-between gap-ds-16">
        <h2 className="font-heading text-h2 text-text-primary">
          {props.title ?? "Catálogo"}
        </h2>
        <a className="text-body-sm text-text-brand hover:underline" href="#top">
          Volver arriba
        </a>
      </div>

      <p className="mt-ds-8 text-body-sm text-text-secondary">
        Navega por el DS como si fuera un “panel de Figma”: cada sección corresponde a frames/variables.
      </p>

      <div className="mt-ds-16 grid gap-ds-12 md:grid-cols-2">
        {props.items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            className="rounded-ds-md border border-border-default bg-surface-2 px-ds-16 py-ds-12 hover:border-border-focus"
          >
            <div className="text-body-sm text-text-primary">{it.label}</div>
            {it.hint ? (
              <div className="mt-ds-4 text-caption text-text-muted">{it.hint}</div>
            ) : null}
          </a>
        ))}
      </div>
    </div>
  );
}
