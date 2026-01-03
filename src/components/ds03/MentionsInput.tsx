import { useMemo, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import Avatar from "./Avatar";

// Catalogo: input con menciones. Uso: import { DSMentionsInput } from "src/components/ds03";
type MentionItem = {
  id: string;
  name: string;
  avatarSrc?: string;
};

const defaultItems: MentionItem[] = [
  { id: "1", name: "Carpintero A" },
  { id: "2", name: "Operario B" },
  { id: "3", name: "PM Studio" },
  { id: "4", name: "Calidad" },
];

export default function MentionsInput(props: {
  value?: string;
  onChange?: (value: string) => void;
  items?: MentionItem[];
  placeholder?: string;
  className?: string;
}) {
  const { value, onChange, items = defaultItems, placeholder = "Write a note...", className } = props;
  const [internalValue, setInternalValue] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mentionStart, setMentionStart] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.name.toLowerCase().includes(q));
  }, [items, query]);

  const setValue = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const getMentionQuery = (text: string, caret: number) => {
    const upToCaret = text.slice(0, caret);
    const atIndex = upToCaret.lastIndexOf("@");
    if (atIndex < 0) return null;
    const afterAt = upToCaret.slice(atIndex + 1);
    if (afterAt.includes(" ") || afterAt.includes("\n")) return null;
    return { query: afterAt, start: atIndex };
  };

  const updateQuery = (text: string, caret: number) => {
    const info = getMentionQuery(text, caret);
    if (!info) {
      setOpen(false);
      setQuery("");
      setMentionStart(null);
      return;
    }

    setOpen(true);
    setQuery(info.query);
    setMentionStart(info.start);
    setActiveIndex(0);
  };

  const insertMention = (item: MentionItem) => {
    const el = textareaRef.current;
    if (!el) return;

    const caret = el.selectionStart ?? currentValue.length;
    const start = mentionStart ?? caret;
    const handle = `@${item.name.replace(/\s+/g, "")}`;
    const before = currentValue.slice(0, start);
    const after = currentValue.slice(caret);
    const next = `${before}${handle} ${after}`;

    setValue(next);
    setOpen(false);
    setQuery("");
    setMentionStart(null);

    requestAnimationFrame(() => {
      el.focus();
      const nextPos = (before + handle + " ").length;
      el.setSelectionRange(nextPos, nextPos);
    });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      if (filtered[activeIndex]) {
        e.preventDefault();
        insertMention(filtered[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className={cn("relative", className)}>
      <textarea
        ref={textareaRef}
        className={cn(
          "w-full min-h-[120px] rounded-ds-md border border-[var(--input-border)]",
          "bg-[var(--input-bg)] px-ds-16 py-[10px]",
          "text-text-primary placeholder:text-text-muted",
          "outline-none transition-[background-color,border-color]",
          "focus:border-[var(--input-border-focus)]"
        )}
        placeholder={placeholder}
        value={currentValue}
        onChange={(e) => {
          setValue(e.target.value);
          updateQuery(e.target.value, e.target.selectionStart ?? e.target.value.length);
        }}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          const target = e.currentTarget;
          updateQuery(target.value, target.selectionStart ?? target.value.length);
        }}
        onKeyUp={(e) => {
          const target = e.currentTarget;
          updateQuery(target.value, target.selectionStart ?? target.value.length);
        }}
      />

      {open && filtered.length > 0 ? (
        <div
          className={cn(
            "absolute left-0 top-full z-10 mt-ds-8 w-full",
            "rounded-ds-md border border-border-default bg-surface-1",
            "shadow-elevation-2"
          )}
        >
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={cn(
                "flex w-full items-center gap-ds-12 px-ds-12 py-ds-8 text-left",
                "text-body-sm",
                idx === activeIndex
                  ? "bg-surface-2 text-text-primary"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text-primary"
              )}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insertMention(item)}
            >
              <Avatar size={24} name={item.name} src={item.avatarSrc} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
