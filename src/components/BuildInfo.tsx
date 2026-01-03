import type { ReactNode } from "react";

// Catalogo: bloque de guia con pasos Figma + frontend. Uso: import BuildInfo from "src/components/BuildInfo";
export default function BuildInfo(props: {
  title?: string;
  figmaSteps: string[];
  frontendSteps: string[];
  notes?: string[];
  codeSample?: { label?: string; code: string };
  children?: ReactNode;
}) {
  const { title, figmaSteps, frontendSteps, notes, codeSample, children } = props;

  return (
    <details className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
      <summary className="cursor-pointer select-none text-body-sm text-text-primary">
        {title ?? "Cómo construir este componente (Figma + Frontend)"}
      </summary>

      <div className="mt-ds-16 grid gap-ds-16">
        <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16">
          <div className="font-heading text-h3 text-text-primary">Construcción en Figma</div>
          <ol className="mt-ds-12 list-decimal pl-ds-24 text-body-sm text-text-secondary space-y-ds-8">
            {figmaSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16">
          <div className="font-heading text-h3 text-text-primary">Construcción en Frontend (React)</div>
          <ol className="mt-ds-12 list-decimal pl-ds-24 text-body-sm text-text-secondary space-y-ds-8">
            {frontendSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>

        {notes?.length ? (
          <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16">
            <div className="text-body-sm text-text-primary">Notas</div>
            <ul className="mt-ds-12 list-disc pl-ds-24 text-body-sm text-text-secondary space-y-ds-8">
              {notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {codeSample ? (
          <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16">
            <div className="text-body-sm text-text-primary">
              {codeSample.label ?? "Ejemplo de uso"}
            </div>
            <pre className="mt-ds-12 overflow-auto rounded-ds-lg border border-border-subtle bg-bg-app p-ds-16 font-mono text-[12px] text-text-secondary">
              {codeSample.code}
            </pre>
          </div>
        ) : null}

        {children ? (
          <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16">
            {children}
          </div>
        ) : null}
      </div>
    </details>
  );
}
