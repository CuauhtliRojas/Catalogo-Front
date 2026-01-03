import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Barlow", "ui-sans-serif", "system-ui"],
        body: ["Inter", "ui-sans-serif", "system-ui"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular"],
      },

      // Tipografía (Text Styles)
      fontSize: {
        "display-industrial": ["48px", { lineHeight: "1.1", fontWeight: "700" }],
        "h1": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "h2": ["24px", { lineHeight: "1.25", fontWeight: "500" }],
        "h3": ["20px", { lineHeight: "1.3", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.55", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "1.55", fontWeight: "400" }],
        "caption": ["12px", { lineHeight: "1.4", fontWeight: "500" }],
        "mono": ["14px", { lineHeight: "1.55", fontWeight: "400" }],
      },

      // Spacing tokens (no sobrescribimos los defaults numéricos de Tailwind)
      spacing: {
        "ds-4": "var(--space-4)",
        "ds-8": "var(--space-8)",
        "ds-12": "var(--space-12)",
        "ds-16": "var(--space-16)",
        "ds-24": "var(--space-24)",
        "ds-32": "var(--space-32)",
      },

      borderRadius: {
        "ds-sm": "var(--radius-sm)",
        "ds-md": "var(--radius-md)",
        "ds-lg": "var(--radius-lg)",
      },

      boxShadow: {
        "elevation-1": "var(--shadow-elevation-1)",
        "elevation-2": "var(--shadow-elevation-2)",
        "elevation-3": "var(--shadow-elevation-3)",
      },

      colors: {
        // Semantic (alias) — usarás estas en UI
        bg: {
          app: "var(--bg-app)",
        },
        surface: {
          1: "var(--bg-surface-1)",
          2: "var(--bg-surface-2)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          brand: "var(--text-brand)",
        },
        action: {
          primary: "var(--action-primary)",
          "primary-fg": "var(--action-primary-fg)",
          secondary: "var(--action-secondary)",
        },
        border: {
          subtle: "var(--border-subtle)",
          default: "var(--border-default)",
          focus: "var(--border-focus)",
        },
        status: {
          success: "var(--status-success)",
          warning: "var(--status-warning)",
          danger: "var(--status-danger)",
          info: "var(--status-info)",
        },

        // Primitives (paleta) — útil para swatches/debug
        neutral: {
          0: "var(--neutral-0)",
          50: "var(--neutral-50)",
          100: "var(--neutral-100)",
          200: "var(--neutral-200)",
          300: "var(--neutral-300)",
          400: "var(--neutral-400)",
          500: "var(--neutral-500)",
          600: "var(--neutral-600)",
          700: "var(--neutral-700)",
          800: "var(--neutral-800)",
          850: "var(--neutral-850)",
          900: "var(--neutral-900)",
          950: "var(--neutral-950)",
        },
        brand: {
          50: "var(--brand-50)",
          100: "var(--brand-100)",
          200: "var(--brand-200)",
          300: "var(--brand-300)",
          400: "var(--brand-400)",
          500: "var(--brand-500)",
          600: "var(--brand-600)",
          700: "var(--brand-700)",
          800: "var(--brand-800)",
          900: "var(--brand-900)",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
