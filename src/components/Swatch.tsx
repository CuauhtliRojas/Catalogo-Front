// Catalogo: muestra un token (nombre + valor). Uso: import Swatch from "src/components/Swatch";
type SwatchProps = {
  name: string;
  value: string; // puede ser HEX o var(--token)
  className?: string;
};

export default function Swatch({ name, value, className }: SwatchProps) {
  return (
    <div className={"flex items-center gap-ds-12 " + (className ?? "")}>
      <div
        className="h-10 w-10 rounded-ds-md border border-border-default"
        style={{ background: value }}
        aria-label={name}
        title={`${name}: ${value}`}
      />
      <div className="min-w-0">
        <div className="font-mono text-mono text-text-primary truncate">{name}</div>
        <div className="font-mono text-caption text-text-muted truncate">{value}</div>
      </div>
    </div>
  );
}
