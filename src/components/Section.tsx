import type { PropsWithChildren } from "react";

// Catalogo: wrapper de seccion con titulo, subtitulo y anchor id. Uso: import Section from "src/components/Section";
export default function Section(
  props: PropsWithChildren<{ id?: string; title: string; subtitle?: string }>
) {
  return (
    <section
      id={props.id}
      className="scroll-mt-24 rounded-ds-lg border border-border-subtle bg-surface-1 p-ds-24 shadow-elevation-1"
    >
      <div className="mb-ds-16">
        <h2 className="font-heading text-h2 text-text-primary">{props.title}</h2>
        {props.subtitle ? (
          <p className="mt-ds-8 text-body-sm text-text-secondary">{props.subtitle}</p>
        ) : null}
      </div>
      {props.children}
    </section>
  );
}
