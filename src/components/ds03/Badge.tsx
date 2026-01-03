import { cn } from "../../lib/cn";

export default function Badge(props: { value: number | string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full",
        "bg-action-primary text-action-primary-fg",
        "px-ds-12 py-[6px] font-heading text-[11px]",
        props.className
      )}
    >
      {props.value}
    </span>
  );
}
