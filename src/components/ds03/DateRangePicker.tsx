import { useState } from "react";
import { cn } from "../../lib/cn";
import Button from "./Button";

// Catalogo: selector de rango con repeticion. Uso: import { DSDateRangePicker } from "src/components/ds03";
type Repeat = "none" | "daily" | "weekly";

type PickerValue = {
  start: string;
  end: string;
  time: string;
  repeat: Repeat;
};

export default function DateRangePicker(props: {
  label?: string;
  onApply?: (value: PickerValue) => void;
  className?: string;
}) {
  const { label = "Date range", onApply, className } = props;
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [time, setTime] = useState("08:00");
  const [repeat, setRepeat] = useState<Repeat>("none");

  const summary = start && end ? `${start} to ${end}` : "Select range";

  const apply = () => {
    onApply?.({ start, end, time, repeat });
    setOpen(false);
  };

  const fieldCls =
    "w-full rounded-ds-md border px-ds-16 py-[10px] text-body " +
    "text-text-primary placeholder:text-text-muted bg-[var(--input-bg)] " +
    "border-[var(--input-border)]";

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-ds-12 rounded-ds-md border",
          "border-border-default bg-surface-2 px-ds-16 py-[10px]",
          "text-body-sm text-text-primary hover:border-border-focus"
        )}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-text-secondary">{label}:</span>
        <span>{summary}</span>
      </button>

      {open ? (
        <div
          className={cn(
            "absolute left-0 z-10 mt-ds-8 w-[320px]",
            "rounded-ds-lg border border-border-default bg-surface-1",
            "p-ds-16 shadow-elevation-2"
          )}
        >
          <div className="grid gap-ds-12">
            <label className="grid gap-ds-8 text-body-sm text-text-secondary">
              Start
              <input type="date" className={fieldCls} value={start} onChange={(e) => setStart(e.target.value)} />
            </label>

            <label className="grid gap-ds-8 text-body-sm text-text-secondary">
              End
              <input type="date" className={fieldCls} value={end} onChange={(e) => setEnd(e.target.value)} />
            </label>

            <label className="grid gap-ds-8 text-body-sm text-text-secondary">
              Time
              <input type="time" className={fieldCls} value={time} onChange={(e) => setTime(e.target.value)} />
            </label>

            <label className="grid gap-ds-8 text-body-sm text-text-secondary">
              Repeat
              <select
                className={fieldCls}
                value={repeat}
                onChange={(e) => setRepeat(e.target.value as Repeat)}
              >
                <option value="none">None</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </label>
          </div>

          <div className="mt-ds-16 flex items-center justify-end gap-ds-12">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={apply}>
              Apply
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
