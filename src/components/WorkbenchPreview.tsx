import { useMemo } from "react";

// Catalogo: preview de layout/base grid. Uso: import WorkbenchPreview from "src/components/WorkbenchPreview";
type Variant = "standard" | "detailed" | "focus";

export default function WorkbenchPreview(props: {
  variant: Variant;
  showGrid: boolean;
  showZones: boolean;
}) {
  const cfg = useMemo(() => {
    const sidebarW =
      props.variant === "focus"
        ? "var(--layout-sidebar-collapsed-w)"
        : "var(--layout-sidebar-w)";

    const drawer = props.variant === "detailed";

    return { sidebarW, drawer };
  }, [props.variant]);

  return (
    <div className="rounded-ds-lg border border-border-default bg-surface-2 p-ds-16">
      <div className="flex flex-wrap items-center justify-between gap-ds-12">
        <div className="text-body-sm text-text-secondary">
          Preview (Frame Desktop 1440×900) — layout fluido (simulado)
        </div>
        <div className="font-mono text-caption text-text-muted">
          margin: 32px · gutter: 24px · cols: 12 · sidebar:{" "}
          {props.variant === "focus" ? "80" : "280"} · topbar: 64 · drawer:{" "}
          {props.variant === "detailed" ? "420" : "0"}
        </div>
      </div>

      {/* “Frame” */}
      <div
        className="relative mt-ds-16 overflow-hidden rounded-ds-lg border border-border-subtle bg-bg-app"
        style={{
          aspectRatio: "1440 / 900",
        }}
      >
        {/* Topbar */}
        <div
          className="absolute left-0 right-0 top-0 border-b border-border-subtle bg-surface-1"
          style={{ height: "var(--layout-topbar-h)" }}
        >
          <div className="flex h-full items-center justify-between px-ds-16">
            <div className="flex items-center gap-ds-12">
              <div className="h-8 w-8 rounded-ds-md bg-action-primary" />
              <div className="text-body-sm text-text-primary">Topbar</div>
              <div className="text-caption text-text-muted">
                (Search, Perfil, Notifs)
              </div>
            </div>
            <div className="text-caption text-text-muted">H: 64px</div>
          </div>
        </div>

        {/* Sidebar */}
        <div
          className="absolute bottom-0 left-0 top-0 border-r border-border-subtle bg-surface-1"
          style={{
            width: cfg.sidebarW,
            paddingTop: "var(--layout-topbar-h)",
          }}
        >
          <div className="flex h-full flex-col gap-ds-12 px-ds-12 py-ds-12">
            <div className="text-body-sm text-text-primary">Sidebar</div>
            <div className="text-caption text-text-muted">
              {props.variant === "focus" ? "W: 80px (icons)" : "W: 280px"}
            </div>
            <div className="mt-ds-12 grid gap-ds-8">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="h-9 rounded-ds-md border border-border-subtle bg-surface-2"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div
          className="absolute bottom-0 right-0"
          style={{
            left: cfg.sidebarW,
            top: "var(--layout-topbar-h)",
          }}
        >
          <div className="relative h-full w-full">
            {/* Content canvas */}
            <div className="absolute inset-0 overflow-auto">
              <div
                className="min-h-full"
                style={{
                  paddingInline: "var(--grid-margin)",
                  paddingBlock: "var(--grid-margin)",
                }}
              >
                <div className="mb-ds-16">
                  <div className="font-heading text-h3 text-text-primary">
                    Content Area (Main)
                  </div>
                  <div className="mt-ds-8 text-body-sm text-text-secondary">
                    Tablas grandes, Kanban, Calendario — scroll-y.
                  </div>
                </div>

                {/* Simulación de cards/tabla */}
                <div className="grid gap-ds-24 md:grid-cols-2">
                  <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16 shadow-elevation-1">
                    <div className="text-body-sm text-text-primary">Tabla / Inventario</div>
                    <div className="mt-ds-12 space-y-ds-8">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-8 rounded-ds-md border border-border-subtle bg-surface-2" />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-ds-lg border border-border-default bg-surface-1 p-ds-16 shadow-elevation-1">
                    <div className="text-body-sm text-text-primary">Kanban / Cards</div>
                    <div className="mt-ds-12 grid grid-cols-2 gap-ds-12">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-16 rounded-ds-md border border-border-subtle bg-surface-2" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer (Detailed View) */}
            {cfg.drawer ? (
              <div
                className="absolute bottom-0 right-0 top-0 border-l border-border-subtle bg-surface-1 shadow-elevation-2"
                style={{
                  width: "var(--layout-drawer-w)",
                  paddingTop: "var(--grid-margin)",
                }}
              >
                <div className="px-ds-16">
                  <div className="flex items-center justify-between">
                    <div className="text-body-sm text-text-primary">Right Panel (Drawer)</div>
                    <div className="text-caption text-text-muted">W: 420px</div>
                  </div>
                  <div className="mt-ds-12 space-y-ds-8">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="h-8 rounded-ds-md border border-border-subtle bg-surface-2" />
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Grid overlay (12 cols stretch) */}
            {props.showGrid ? (
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute bottom-0 right-0 top-0"
                  style={{
                    left: cfg.sidebarW,
                    top: "var(--layout-topbar-h)",
                  }}
                >
                  <div
                    className="h-full"
                    style={{
                      paddingInline: "var(--grid-margin)",
                      paddingBlock: "var(--grid-margin)",
                    }}
                  >
                    <div
                      className="grid h-full"
                      style={{
                        gridTemplateColumns: "repeat(var(--grid-columns), minmax(0, 1fr))",
                        gap: "var(--grid-gutter)",
                      }}
                    >
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-full rounded-ds-sm border border-border-subtle bg-[rgba(217,137,18,0.08)]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Zones overlay */}
            {props.showZones ? (
              <div className="pointer-events-none absolute inset-0">
                {/* Red = Sidebar */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-[rgba(239,68,68,0.10)]"
                  style={{ width: cfg.sidebarW }}
                />
                {/* Yellow = Topbar */}
                <div
                  className="absolute left-0 right-0 top-0 bg-[rgba(245,158,11,0.10)]"
                  style={{ height: "var(--layout-topbar-h)" }}
                />
                {/* Green = Content */}
                <div
                  className="absolute bg-[rgba(16,185,129,0.08)]"
                  style={{
                    left: cfg.sidebarW,
                    top: "var(--layout-topbar-h)",
                    right: 0,
                    bottom: 0,
                  }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-ds-16 text-caption text-text-muted">
        Nota técnica (CSS): <span className="font-mono">padding-inline: 32px</span> y{" "}
        <span className="font-mono">gap: 24px</span> en el contenido principal.
      </div>
    </div>
  );
}
