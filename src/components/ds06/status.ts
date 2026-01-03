// Catalogo: mapeos de estado/prioridad. Uso: consume TASK_STATUS/PRIORITY en UI.
export type Tone = "neutral" | "info" | "success" | "warning" | "danger" | "brand";

export type TaskStatusKey = "todo" | "in_corte" | "in_armado" | "done" | "blocked";
export type PriorityKey = "low" | "medium" | "high";

export const TASK_STATUS: Record<
  TaskStatusKey,
  { label: string; tone: Tone; icon: string }
> = {
  todo: { label: "Por hacer", tone: "neutral", icon: "list" },
  in_corte: { label: "En Corte", tone: "info", icon: "ruler" },
  in_armado: { label: "En Armado", tone: "warning", icon: "grid" },
  done: { label: "Terminado", tone: "success", icon: "check" },
  blocked: { label: "Falta Material", tone: "danger", icon: "stop" },
};

export const PRIORITY: Record<
  PriorityKey,
  { label: string; tone: Tone; dotTone: Tone }
> = {
  high: { label: "Alta", tone: "danger", dotTone: "danger" },
  medium: { label: "Media", tone: "warning", dotTone: "warning" },
  low: { label: "Baja", tone: "neutral", dotTone: "neutral" },
};
