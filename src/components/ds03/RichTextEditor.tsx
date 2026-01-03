import { useRef } from "react";
import { cn } from "../../lib/cn";

// Catalogo: editor rich text simple para notas. Uso: import { DSRichTextEditor } from "src/components/ds03";
type ToolbarAction = "bold" | "italic" | "list" | "link";

export default function RichTextEditor(props: {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}) {
  const { value, onChange, className } = props;
  const editorRef = useRef<HTMLDivElement>(null);

  const exec = (action: ToolbarAction) => {
    if (action === "link") {
      const url = window.prompt("Enter URL");
      if (!url) return;
      document.execCommand("createLink", false, url);
      editorRef.current?.focus();
      return;
    }

    const command = action === "bold" ? "bold" : action === "italic" ? "italic" : "insertUnorderedList";
    document.execCommand(command, false);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    onChange?.(editorRef.current?.innerHTML ?? "");
  };

  const toolbarButton =
    "rounded-ds-md border border-border-default bg-surface-2 px-ds-12 py-[6px] " +
    "text-caption text-text-secondary hover:border-border-focus hover:text-text-primary";

  return (
    <div className={cn("grid gap-ds-12", className)}>
      <div className="flex flex-wrap items-center gap-ds-8">
        <button
          type="button"
          className={toolbarButton}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("bold")}
        >
          Bold
        </button>
        <button
          type="button"
          className={toolbarButton}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("italic")}
        >
          Italic
        </button>
        <button
          type="button"
          className={toolbarButton}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("list")}
        >
          List
        </button>
        <button
          type="button"
          className={toolbarButton}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("link")}
        >
          Link
        </button>
      </div>

      <div
        ref={editorRef}
        className={cn(
          "rt min-h-[140px] rounded-ds-md border border-border-default",
          "bg-neutral-900 p-ds-16 text-text-primary",
          "outline-none focus:border-border-focus"
        )}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value ?? "" }}
        role="textbox"
        aria-multiline="true"
      />
    </div>
  );
}
