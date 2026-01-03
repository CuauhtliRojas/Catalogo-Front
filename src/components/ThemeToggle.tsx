import { useEffect, useState } from "react";

// Catalogo: toggle de tema para probar tokens. Uso: import ThemeToggle from "src/components/ThemeToggle";
type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const root = document.documentElement;
    const current = (root.dataset.theme as Theme) || "dark";
    setTheme(current);
  }, []);

  function apply(next: Theme) {
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }

  return (
    <div className="flex items-center gap-ds-12">
      <span className="text-body-sm text-text-secondary">Tema:</span>

      <button
        className={[
          "rounded-ds-md border px-ds-16 py-ds-8 text-body-sm",
          theme === "dark"
            ? "border-border-focus bg-surface-2 text-text-primary"
            : "border-border-default bg-surface-1 text-text-secondary",
        ].join(" ")}
        onClick={() => apply("dark")}
        type="button"
      >
        Dark
      </button>

      <button
        className={[
          "rounded-ds-md border px-ds-16 py-ds-8 text-body-sm",
          theme === "light"
            ? "border-border-focus bg-surface-2 text-text-primary"
            : "border-border-default bg-surface-1 text-text-secondary",
        ].join(" ")}
        onClick={() => apply("light")}
        type="button"
      >
        Light
      </button>
    </div>
  );
}
