// Catalogo: fuente de verdad para banners. Uso: consume SYSTEM_BANNERS en UI.
export type SystemBannerKey = "offline" | "syncing" | "error";

export const SYSTEM_BANNERS: Record<SystemBannerKey, {
  title: string;
  subtitle: string;
  tone: "warning" | "info" | "danger";
  icon: any; // DSIcon name
}> = {
  offline: {
    title: "Sin conexión",
    subtitle: "Trabajando en modo offline. Los cambios se enviarán al reconectar.",
    tone: "warning",
    icon: "calendar", // puedes cambiar por wifi-off si lo agregas
  },
  syncing: {
    title: "Sincronizando",
    subtitle: "Guardando cambios…",
    tone: "info",
    icon: "timeline", // o refresh si lo agregas
  },
  error: {
    title: "Error de sincronización",
    subtitle: "No se pudieron guardar los cambios. Reintenta.",
    tone: "danger",
    icon: "stop",
  },
};
