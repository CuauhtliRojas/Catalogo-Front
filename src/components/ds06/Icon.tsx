// Catalogo: set de iconos. Uso: import { DSIcon } from "src/components/ds06";
type IconName =
  // Keep this list in sync with the switch below.
  // Navigation & System
  | "search"
  | "bell"
  | "bell-active"
  | "settings"
  | "user"
  | "menu"
  | "grid"
  // Actions
  | "plus"
  | "check"
  | "close"
  | "edit"
  | "trash"
  | "more"
  | "more-horizontal"
  | "chevron-down"
  | "chevron-right"
  | "chevron-left"
  | "filter"
  | "repeat"
  | "lock"
  | "link-break"
  | "inbox"
  | "copy"
  | "flag"
  | "matrix"
  | "history"
  // Domain Specific
  | "calendar"
  | "timeline"
  | "report"
  | "archive"
  | "file"
  | "ruler"
  | "truck"
  // Already used in previous DS
  | "clip"
  | "list"
  | "stop"
  | "grip";

type IconSize = 16 | 20 | 24;

export default function Icon(props: {
  name: IconName;
  size?: IconSize;
  strokeWidth?: 1.5 | 2;
  className?: string;
}) {
  const size = props.size ?? 20;
  const strokeWidth = props.strokeWidth ?? 2;

  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    xmlns: "http://www.w3.org/2000/svg",
    className: props.className,
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (props.name) {
    /* =========================
      Navigation & System
    ========================= */
    case "search":
      return (
        <svg {...common}>
          <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      );

    case "bell":
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7Z" />
          <path d="M10 19a2 2 0 0 0 4 0" />
        </svg>
      );

    case "bell-active":
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7Z" />
          <path d="M10 19a2 2 0 0 0 4 0" />
          {/* Active dot */}
          <circle cx="18.5" cy="5.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );

    case "settings":
      return (
        <svg {...common}>
          <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.04.04-1.7 2.95-.06-.02a1.7 1.7 0 0 0-2.01.66l-.04.06h-3.4l-.04-.06a1.7 1.7 0 0 0-2.01-.66l-.06.02-1.7-2.95.04-.04A1.7 1.7 0 0 0 4.6 15l-.06-.02v-3l.06-.02a1.7 1.7 0 0 0 .34-1.87l-.04-.04 1.7-2.95.06.02a1.7 1.7 0 0 0 2.01-.66l.04-.06h3.4l.04.06a1.7 1.7 0 0 0 2.01.66l.06-.02 1.7 2.95-.04.04A1.7 1.7 0 0 0 19.4 12l.06.02v3l-.06-.02Z" />
        </svg>
      );

    case "user":
      return (
        <svg {...common}>
          <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      );

    case "menu":
      return (
        <svg {...common}>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      );

    case "grid":
      return (
        <svg {...common}>
          <path d="M4 4h7v7H4Z" />
          <path d="M13 4h7v7h-7Z" />
          <path d="M4 13h7v7H4Z" />
          <path d="M13 13h7v7h-7Z" />
        </svg>
      );

    /* =========================
      Actions
    ========================= */
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );

    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </svg>
      );

    case "edit":
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z" />
        </svg>
      );

    case "trash":
      return (
        <svg {...common}>
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="M19 6l-1 16H6L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
        </svg>
      );

    case "more":
      return (
        <svg {...common}>
          <path d="M12 5h.01" />
          <path d="M12 12h.01" />
          <path d="M12 19h.01" />
        </svg>
      );

    case "more-horizontal":
      return (
        <svg {...common}>
          <path d="M5 12h.01" />
          <path d="M12 12h.01" />
          <path d="M19 12h.01" />
        </svg>
      );

    case "chevron-down":
      return (
        <svg {...common}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      );

    case "chevron-right":
      return (
        <svg {...common}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      );

    case "chevron-left":
      return (
        <svg {...common}>
          <path d="M15 6l-6 6 6 6" />
        </svg>
      );

    case "filter":
      return (
        <svg {...common}>
          <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />
        </svg>
      );

    case "repeat":
      return (
        <svg {...common}>
          <path d="M21 7h-9a7 7 0 0 0-7 7" />
          <path d="M7 3h4" />
          <path d="M3 19h9a7 7 0 0 0 7-7" />
          <path d="M17 21h4" />
          <path d="M21 7l-3-3" />
          <path d="M21 7l-3 3" />
          <path d="M3 19l3-3" />
          <path d="M3 19l3 3" />
        </svg>
      );

    case "lock":
      return (
        <svg {...common}>
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          <path d="M5 11h14v10H5Z" />
        </svg>
      );

    case "link-break":
      return (
        <svg {...common}>
          <path d="M10 13a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1.5 1.5" />
          <path d="M14 11a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1.5-1.5" />
          <path d="M9 9l-2 2" />
          <path d="M15 15l2-2" />
        </svg>
      );

    case "inbox":
      return (
        <svg {...common}>
          <path d="M3 12h6l2 3h2l2-3h6" />
          <path d="M5 6h14l2 6v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7l2-6Z" />
        </svg>
      );

    case "copy":
      return (
        <svg {...common}>
          <path d="M9 9h11v12H9Z" />
          <path d="M4 3h11v12H4Z" />
        </svg>
      );

    case "flag":
      return (
        <svg {...common}>
          <path d="M5 3v18" />
          <path d="M5 4h12l-2 4 2 4H5" />
        </svg>
      );

    case "matrix":
      return (
        <svg {...common}>
          <path d="M5 5h3v3H5Z" />
          <path d="M10.5 5h3v3h-3Z" />
          <path d="M16 5h3v3h-3Z" />
          <path d="M5 10.5h3v3H5Z" />
          <path d="M10.5 10.5h3v3h-3Z" />
          <path d="M16 10.5h3v3h-3Z" />
          <path d="M5 16h3v3H5Z" />
          <path d="M10.5 16h3v3h-3Z" />
          <path d="M16 16h3v3h-3Z" />
        </svg>
      );

    case "history":
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v4h4" />
          <path d="M12 7v5l3 3" />
        </svg>
      );

    /* =========================
      Domain Specific
    ========================= */
    case "calendar":
      return (
        <svg {...common}>
          <path d="M7 3v3" />
          <path d="M17 3v3" />
          <path d="M4 8h16" />
          <path d="M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        </svg>
      );

    case "timeline":
      return (
        <svg {...common}>
          <path d="M4 6h7v4H4Z" />
          <path d="M13 14h7v4h-7Z" />
          <path d="M4 18h7" />
          <path d="M13 6h7" />
          <path d="M11 8h2" />
          <path d="M11 16h2" />
        </svg>
      );

    case "report":
      return (
        <svg {...common}>
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="M8 16V10" />
          <path d="M12 16V7" />
          <path d="M16 16v-4" />
        </svg>
      );

    case "archive":
      return (
        <svg {...common}>
          <path d="M3 7h18" />
          <path d="M5 7l1-3h12l1 3" />
          <path d="M6 7v14h12V7" />
          <path d="M10 11h4" />
        </svg>
      );

    case "file":
      return (
        <svg {...common}>
          <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v5h5" />
        </svg>
      );

    case "ruler":
      return (
        <svg {...common}>
          <path d="M3 16 16 3l5 5L8 21 3 16Z" />
          <path d="M7 12l2 2" />
          <path d="M10 9l2 2" />
          <path d="M13 6l2 2" />
        </svg>
      );

    case "truck":
      return (
        <svg {...common}>
          <path d="M3 17V7h11v10H3Z" />
          <path d="M14 10h4l3 3v4h-7" />
          <path d="M6 17a2 2 0 1 0 4 0" />
          <path d="M16 17a2 2 0 1 0 4 0" />
        </svg>
      );

    /* =========================
      Compatibility (used before)
    ========================= */
    case "clip":
      return (
        <svg {...common}>
          <path d="M21 8.5 12.2 17.3a5 5 0 0 1-7.1-7.1L13 2.3a3.5 3.5 0 0 1 5 5L9.5 15.8a2 2 0 1 1-2.8-2.8l8.2-8.2" />
        </svg>
      );

    case "list":
      return (
        <svg {...common}>
          <path d="M8 6h13" />
          <path d="M8 12h13" />
          <path d="M8 18h13" />
          <path d="M3 6h1" />
          <path d="M3 12h1" />
          <path d="M3 18h1" />
        </svg>
      );

    case "stop":
      return (
        <svg {...common}>
          <path d="M8 2h8l6 6v8l-6 6H8l-6-6V8l6-6Z" />
          <path d="M9 9l6 6" />
          <path d="M15 9l-6 6" />
        </svg>
      );

    case "grip":
      return (
        <svg {...common}>
          <path d="M9 6h.01" />
          <path d="M9 10h.01" />
          <path d="M9 14h.01" />
          <path d="M9 18h.01" />
          <path d="M15 6h.01" />
          <path d="M15 10h.01" />
          <path d="M15 14h.01" />
          <path d="M15 18h.01" />
        </svg>
      );

    default:
      return null;
  }
}
