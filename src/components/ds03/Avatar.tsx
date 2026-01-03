import { cn } from "../../lib/cn";

// Catalogo: avatar con iniciales o imagen. Uso: import { DSAvatar } from "src/components/ds03";
export default function Avatar(props: {
  size?: 24 | 32 | 40;
  name: string;
  src?: string;
}) {
  const { size = 32, name, src } = props;
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  const wh = size === 24 ? "h-6 w-6" : size === 40 ? "h-10 w-10" : "h-8 w-8";
  const text = size === 24 ? "text-[11px]" : size === 40 ? "text-body-sm" : "text-caption";

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border-default",
        "bg-neutral-700 text-text-secondary overflow-hidden",
        wh
      )}
      title={name}
      aria-label={name}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span className={cn("font-heading", text)}>{initials}</span>
      )}
    </div>
  );
}
