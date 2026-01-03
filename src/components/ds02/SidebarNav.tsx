import Icon from "../ds06/Icon";
import { cn } from "../../lib/cn";

// Catalogo: sidebar base para layouts con navegacion primaria. Uso: import SidebarNav from "src/components/ds02/SidebarNav";
type SidebarKey = "inbox" | "today" | "upcoming" | "tasks";

type SidebarItem = {
  key: SidebarKey;
  label: string;
  icon: "inbox" | "calendar" | "timeline" | "list";
};

// Navigation model for the sidebar; keep keys stable for active state.
const items: SidebarItem[] = [
  { key: "inbox", label: "Inbox", icon: "inbox" },
  { key: "today", label: "Today", icon: "calendar" },
  { key: "upcoming", label: "Upcoming", icon: "timeline" },
  { key: "tasks", label: "My Tasks", icon: "list" },
];

export default function SidebarNav(props: {
  active?: SidebarKey;
  onSelect?: (key: SidebarKey) => void;
  className?: string;
}) {
  const { active = "inbox", onSelect, className } = props;

  return (
    <aside
      className={cn(
        "w-[280px] h-full border-r border-border-subtle",
        "bg-surface-1 text-text-primary",
        "p-ds-16",
        className
      )}
    >
      <button
        type="button"
        className={cn(
          "w-full flex items-center justify-between",
          "rounded-ds-md border border-border-default",
          "bg-surface-2 px-ds-12 py-ds-8",
          "text-body-sm text-text-secondary hover:text-text-primary"
        )}
      >
        {/* Placeholder for org/workspace switcher. */}
        <span>Workspace</span>
        <Icon name="chevron-down" size={16} className="text-text-muted" />
      </button>

      <div className="mt-ds-16 grid gap-ds-8">
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect?.(item.key)}
              className={cn(
                "flex items-center gap-ds-12 rounded-ds-md px-ds-12 py-ds-8",
                "border border-transparent text-body-sm",
                isActive
                  ? "bg-[rgba(217,137,18,0.15)] border-l-2 border-brand-500 text-text-primary"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text-primary"
              )}
            >
              <Icon name={item.icon} size={20} className={isActive ? "text-brand-500" : "text-text-muted"} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
