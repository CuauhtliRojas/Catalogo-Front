import { useEffect, useState } from "react";
import Section from "../components/Section";
import Swatch from "../components/Swatch";
import ThemeToggle from "../components/ThemeToggle";
import Catalog from "../components/Catalog";
import WorkbenchPreview from "../components/WorkbenchPreview";
import BuildInfo from "../components/BuildInfo";
import Button from "../components/ds03/Button";
import { DSIcon, StatusPill, TASK_STATUS, PRIORITY, SystemBanner } from "../components/ds06";

import { BaseModal, BaseDrawer, CommandPalette, useToast, QuickAddModal } from "../components/ds05";

import { TaskRow, TaskCard, type TaskRowState, type TaskCardState } from "../components/ds04";

import SidebarNav from "../components/ds02/SidebarNav";
import SettingsShell from "../components/ds02/SettingsShell";

import {
  DSButton,
  DSIconButton,
  DSTextField,
  DSSearchField,
  DSCheckbox,
  DSSwitch,
  DSChip,
  DSBadge,
  DSAvatar,
  DSSegmentedTabs,
  DSTooltip,
  DSRichTextEditor,
  DSDateRangePicker,
  DSMentionsInput,
  DSProgressBar,
} from "../components/ds03";

// Catalog page: tokens, layout rules, and component demos with stable anchor ids.
/* ===== DS-01 (igual que antes) ===== */
// Keep token keys aligned with CSS variables; these arrays drive the swatch lists.
const primitivesNeutral = [
  ["neutral/0", "var(--neutral-0)"],
  ["neutral/50", "var(--neutral-50)"],
  ["neutral/100", "var(--neutral-100)"],
  ["neutral/200", "var(--neutral-200)"],
  ["neutral/300", "var(--neutral-300)"],
  ["neutral/400", "var(--neutral-400)"],
  ["neutral/500", "var(--neutral-500)"],
  ["neutral/600", "var(--neutral-600)"],
  ["neutral/700", "var(--neutral-700)"],
  ["neutral/800", "var(--neutral-800)"],
  ["neutral/900", "var(--neutral-900)"],
  ["neutral/950", "var(--neutral-950)"],
] as const;

const primitivesBrand = [
  ["brand/50", "var(--brand-50)"],
  ["brand/100", "var(--brand-100)"],
  ["brand/200", "var(--brand-200)"],
  ["brand/300", "var(--brand-300)"],
  ["brand/400", "var(--brand-400)"],
  ["brand/500", "var(--brand-500)"],
  ["brand/600", "var(--brand-600)"],
  ["brand/700", "var(--brand-700)"],
  ["brand/800", "var(--brand-800)"],
  ["brand/900", "var(--brand-900)"],
] as const;

const primitivesStatus = [
  ["success/500", "var(--success-500)"],
  ["warning/500", "var(--warning-500)"],
  ["danger/500", "var(--danger-500)"],
  ["info/500", "var(--info-500)"],
] as const;

const semantic = [
  ["bg/app", "var(--bg-app)"],
  ["bg/surface-1", "var(--bg-surface-1)"],
  ["bg/surface-2", "var(--bg-surface-2)"],
  ["text/primary", "var(--text-primary)"],
  ["text/secondary", "var(--text-secondary)"],
  ["text/muted", "var(--text-muted)"],
  ["text/brand", "var(--text-brand)"],
  ["action/primary", "var(--action-primary)"],
  ["action/primary-fg", "var(--action-primary-fg)"],
  ["action/secondary", "var(--action-secondary)"],
  ["border/subtle", "var(--border-subtle)"],
  ["border/default", "var(--border-default)"],
  ["border/focus", "var(--border-focus)"],
  ["status/success", "var(--status-success)"],
  ["status/warning", "var(--status-warning)"],
  ["status/danger", "var(--status-danger)"],
  ["status/info", "var(--status-info)"],
] as const;

export default function FoundationsDS01() {
  /* ===== DS-02 controls ===== */
  // Demo-only toggles for the grid overlay and template preview.
  const [variant, setVariant] = useState<"standard" | "detailed" | "focus">("standard");
  const [showGrid, setShowGrid] = useState(true);
  const [showZones, setShowZones] = useState(true);

  return (
    <div className="min-h-screen bg-bg-app" id="top">
      {/* Header */}
      <header className="border-b border-border-subtle bg-surface-1">
        <div className="mx-auto max-w-6xl px-ds-24 py-ds-16">
          <div className="flex flex-wrap items-center justify-between gap-ds-16">
            <div>
              <h1 className="font-heading text-h1 text-text-primary">
                Maderoso — Design System Catalog
              </h1>
              <p className="mt-ds-8 text-body-sm text-text-secondary">
                Catálogo: DS-01 (Tokens) + DS-02 (Grid & Layout Rules)
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-ds-24 py-ds-24">
        <div className="grid gap-ds-24">
          {/* ===== CATALOGO ===== */}
          {/* Catalog anchors must match the Section ids below. */}
          <Catalog
            title="Catálogo (inicio)"
            items={[
              { label: "DS-01 · Semantic (alias)", href: "#ds01-sem", hint: "Variables semánticas por modo" },
              { label: "DS-01 · Primitives (Neutral)", href: "#ds01-neutral", hint: "Iron: fondos/bordes" },
              { label: "DS-01 · Primitives (Brand)", href: "#ds01-brand", hint: "Timber: primario/acento" },
              { label: "DS-01 · Primitives (Status)", href: "#ds01-status", hint: "success/warning/danger/info" },
              { label: "DS-01 · Tipografía", href: "#ds01-type", hint: "Barlow/Inter/JetBrains Mono" },
              { label: "DS-01 · Shape & Elevation", href: "#ds01-shape", hint: "spacing/radius/shadow" },

              { label: "DS-02 · Frame Base & Grid", href: "#ds02-grid", hint: "1440×900, 12 cols stretch" },
              { label: "DS-02 · Layout Measures", href: "#ds02-measures", hint: "Workbench constants" },
              { label: "DS-02 · Templates Base", href: "#ds02-templates", hint: "Standard/Detailed/Focus" },
              { label: "DS-02 · Sidebar Nav", href: "#ds02-sidebar", hint: "Workspace + items fijos" },
              { label: "DS-02 · Settings Shell", href: "#ds02-settings", hint: "Nav 240px + content" },

              { label: "DS-03 · Reglas de Oro", href: "#ds03-rules", hint: "The Maderoso Way" },
              { label: "DS-03 · Button", href: "#ds03-button", hint: "Primary/Secondary/Ghost/Destructive" },
              { label: "DS-03 · Icon Button", href: "#ds03-iconbtn", hint: "32/40px, tools" },
              { label: "DS-03 · TextField", href: "#ds03-input", hint: "Default/Focus/Error + Mono" },
              { label: "DS-03 · Search Field", href: "#ds03-search", hint: "Topbar + Ctrl+K badge" },
              { label: "DS-03 · Checkbox & Switch", href: "#ds03-binary", hint: "Estados binarios" },
              { label: "DS-03 · Chip/Tag", href: "#ds03-chip", hint: "Status y Priority" },
              { label: "DS-03 · Badge", href: "#ds03-badge", hint: "Contadores sidebar/notifs" },
              { label: "DS-03 · Avatar", href: "#ds03-avatar", hint: "Equipo / asignaciones" },
              { label: "DS-03 · Tabs", href: "#ds03-tabs", hint: "Lista/Kanban/Calendario" },
              { label: "DS-03 · Tooltip", href: "#ds03-tooltip", hint: "Micro-ayuda" },
              { label: "DS-03 · Rich Text Editor", href: "#ds03-richtext", hint: "Toolbar + rt styles" },
              { label: "DS-03 · Date Range Picker", href: "#ds03-daterange", hint: "Popover + repeat" },
              { label: "DS-03 · Mentions Input", href: "#ds03-mentions", hint: "@ menciones + dropdown" },
              { label: "DS-03 · Progress Bar", href: "#ds03-progress", hint: "Track + % label" },

              { label: "DS-04 · Task Row (List View)", href: "#ds04-row", hint: "Inventario de tareas / listas" },
              { label: "DS-04 · Task Card (Kanban)", href: "#ds04-card", hint: "Hoja de viajero / estaciones" },
              { label: "DS-04 · Propiedades (Boolean)", href: "#ds04-props", hint: "ShowCover/ShowID/Blocked/Subtasks" },

              { label: "DS-05 · Base Modal", href: "#ds05-modal", hint: "Confirmaciones / formularios cortos" },
              { label: "DS-05 · Base Drawer", href: "#ds05-drawer", hint: "Detail Workspace (420/600)" },
              { label: "DS-05 · Command Palette", href: "#ds05-cmdk", hint: "Ctrl+K" },
              { label: "DS-05 · Quick Add", href: "#ds05-quickadd", hint: "Textarea con tokens" },
              { label: "DS-05 · Toast / Snackbar", href: "#ds05-toast", hint: "Feedback async" },

              { label: "DS-06 · Icon Set", href: "#ds06-icons", hint: "Outline 16/20/24 + inventario mínimo" },
              { label: "DS-06 · New Icons", href: "#ds06-new-icons", hint: "repeat/lock/link-break/..." },
              { label: "DS-06 · System Banner", href: "#ds06-banner", hint: "offline/syncing/error" },
              { label: "DS-06 · Status System", href: "#ds06-status", hint: "Estado de dominio + prioridades" },
            ]}
          />

          {/* ===== DS-01 ===== */}
          <Section
            id="ds01-sem"
            title="DS-01 · Semantic (Alias) — lo que usarás en UI"
            subtitle='Simula Figma: "Semantic collection" con alias a Primitives por modo (Dark/Light).'
          >
            <div className="grid gap-ds-16 md:grid-cols-2">
              <div className="rounded-ds-lg border border-border-default bg-surface-2 p-ds-16">
                <div className="text-caption text-text-muted">Preview</div>
                <div className="mt-ds-12">
                  <div className="font-heading text-h3 text-text-primary">
                    Card / Panel (surface-2)
                  </div>
                  <div className="mt-ds-8 text-body-sm text-text-secondary">
                    Texto secundario / metadatos.
                  </div>
                  <div className="mt-ds-16 flex flex-wrap gap-ds-12">
                    <button
                      className="rounded-ds-md bg-action-primary px-ds-16 py-ds-8 text-body-sm text-action-primary-fg"
                      type="button"
                    >
                      Acción primaria
                    </button>
                    <button
                      className="rounded-ds-md border border-border-default bg-action-secondary px-ds-16 py-ds-8 text-body-sm text-text-primary"
                      type="button"
                    >
                      Acción secundaria
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid gap-ds-12">
                {semantic.map(([name, value]) => (
                  <Swatch key={name} name={name} value={value} />
                ))}
              </div>
            </div>
          </Section>

          <Section
            id="ds01-neutral"
            title="DS-01 · Primitives — Neutral (Iron)"
            subtitle='Simula Figma: Local Variables → Primitives → Color → neutral/XXX → pegar HEX.'
          >
            <div className="grid gap-ds-12 md:grid-cols-2">
              {primitivesNeutral.map(([name, value]) => (
                <Swatch key={name} name={name} value={value} />
              ))}
            </div>
          </Section>

          <Section
            id="ds01-brand"
            title="DS-01 · Primitives — Brand (Timber)"
            subtitle="Extraído del hacha del logo. Usado como acción primaria y acentos."
          >
            <div className="grid gap-ds-12 md:grid-cols-2">
              {primitivesBrand.map(([name, value]) => (
                <Swatch key={name} name={name} value={value} />
              ))}
            </div>
          </Section>

          <Section id="ds01-status" title="DS-01 · Primitives — Functional (Status)" subtitle="Semántica estándar para estados.">
            <div className="grid gap-ds-12 md:grid-cols-2">
              {primitivesStatus.map(([name, value]) => (
                <Swatch key={name} name={name} value={value} />
              ))}
            </div>
          </Section>

          <Section id="ds01-type" title="DS-01 · Tipografía (Text Styles)" subtitle="Headings: Barlow · Body: Inter · Mono: JetBrains Mono">
            <div className="grid gap-ds-12">
              <div className="font-heading text-display-industrial">Display/Industrial — KPI 48px</div>
              <div className="font-heading text-h1">Heading/H1 — 32px</div>
              <div className="font-heading text-h2">Heading/H2 — 24px</div>
              <div className="font-heading text-h3">Heading/H3 — 20px</div>
              <div className="font-body text-body-lg">Body/Large — 18px</div>
              <div className="font-body text-body">Body/Base — 16px</div>
              <div className="font-body text-body-sm">Body/Small — 14px</div>
              <div className="font-body text-caption text-text-muted">Caption/Tiny — 12px</div>
              <div className="font-mono text-mono">Mono/Code — JetBrains Mono 14px · 240x120cm</div>
            </div>
          </Section>

          <Section id="ds01-shape" title="DS-01 · Shape & Elevation" subtitle="Escala base 4px, radios sutiles, elevación por sombras + bordes.">
            <div className="grid gap-ds-24 md:grid-cols-3">
              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-caption text-text-muted">Spacing</div>
                <div className="mt-ds-12 grid gap-ds-12">
                  {[
                    ["space/4", "var(--space-4)"],
                    ["space/8", "var(--space-8)"],
                    ["space/12", "var(--space-12)"],
                    ["space/16", "var(--space-16)"],
                    ["space/24", "var(--space-24)"],
                    ["space/32", "var(--space-32)"],
                  ].map(([label, w]) => (
                    <div key={label} className="flex items-center gap-ds-12">
                      <div className="h-2 bg-action-primary" style={{ width: `calc(${w} * 2)` }} />
                      <span className="font-mono text-caption text-text-secondary">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-caption text-text-muted">Radius</div>
                <div className="mt-ds-12 grid gap-ds-12">
                  <div className="flex items-center gap-ds-12">
                    <div className="h-10 w-10 rounded-ds-sm border border-border-default bg-surface-1" />
                    <span className="font-mono text-caption text-text-secondary">radius/sm (4px)</span>
                  </div>
                  <div className="flex items-center gap-ds-12">
                    <div className="h-10 w-10 rounded-ds-md border border-border-default bg-surface-1" />
                    <span className="font-mono text-caption text-text-secondary">radius/md (8px)</span>
                  </div>
                  <div className="flex items-center gap-ds-12">
                    <div className="h-10 w-10 rounded-ds-lg border border-border-default bg-surface-1" />
                    <span className="font-mono text-caption text-text-secondary">radius/lg (12px)</span>
                  </div>
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-caption text-text-muted">Elevation</div>
                <div className="mt-ds-12 grid gap-ds-12">
                  <div className="rounded-ds-md border border-border-default bg-surface-1 p-ds-12 shadow-elevation-1">
                    <div className="text-body-sm text-text-primary">Elevation/1</div>
                    <div className="text-caption text-text-muted">Card</div>
                  </div>
                  <div className="rounded-ds-md border border-border-default bg-surface-1 p-ds-12 shadow-elevation-2">
                    <div className="text-body-sm text-text-primary">Elevation/2</div>
                    <div className="text-caption text-text-muted">Dropdown/Menu</div>
                  </div>
                  <div className="rounded-ds-md border border-border-default bg-surface-1 p-ds-12 shadow-elevation-3">
                    <div className="text-body-sm text-text-primary">Elevation/3</div>
                    <div className="text-caption text-text-muted">Modal</div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* ===== DS-02 ===== */}
          <Section
            id="ds02-grid"
            title="DS-02 · Grid + Layout Rules"
            subtitle="Frame Base & Grid System: 1440×900, 12 columnas (stretch), margin 32px, gutter 24px."
          >
            <WorkbenchPreview variant={variant} showGrid={showGrid} showZones={showZones} />

            <div className="mt-ds-16 grid gap-ds-12 md:grid-cols-3">
              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Grid (Figma)</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  Count: 12 · Type: Stretch · Margin: 32 · Gutter: 24
                </div>
                <div className="mt-ds-12 font-mono text-caption text-text-muted">
                  React/CSS: padding-inline: 32px<br />
                  gap: 24px
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Overlay</div>
                <div className="mt-ds-12 flex items-center gap-ds-12">
                  <input
                    id="grid"
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                  />
                  <label htmlFor="grid" className="text-body-sm text-text-secondary">
                    Mostrar grid (12 cols)
                  </label>
                </div>
                <div className="mt-ds-12 flex items-center gap-ds-12">
                  <input
                    id="zones"
                    type="checkbox"
                    checked={showZones}
                    onChange={(e) => setShowZones(e.target.checked)}
                  />
                  <label htmlFor="zones" className="text-body-sm text-text-secondary">
                    Mostrar zonas (Sidebar/Topbar/Content)
                  </label>
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Templates</div>
                <div className="mt-ds-12 grid gap-ds-8">
                  {[
                    ["standard", "Standard Dashboard"],
                    ["detailed", "Detailed View (With Drawer)"],
                    ["focus", "Focus Mode (Construction View)"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setVariant(key as any)}
                      className={[
                        "rounded-ds-md border px-ds-16 py-ds-8 text-body-sm text-left",
                        variant === key
                          ? "border-border-focus bg-surface-1 text-text-primary"
                          : "border-border-default bg-surface-2 text-text-secondary hover:border-border-focus",
                      ].join(" ")}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          <Section
            id="ds02-measures"
            title="DS-02 · Layout Measures (Reglas Globales) — The Workbench"
            subtitle="Constantes para no ‘adivinar’ medidas en cada pantalla."
          >
            <div className="grid gap-ds-16 md:grid-cols-2">
              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Constantes</div>
                <div className="mt-ds-12 font-mono text-mono text-text-secondary">
                  Sidebar (Nav): W 280px (fixed)<br />
                  Sidebar Collapsed: W 80px (fixed)<br />
                  Topbar: H 64px (fixed)<br />
                  Right Panel (Drawer): W 420px (overlay/push)<br />
                  Main Content: Fluid (scroll-y)
                </div>

                <div className="mt-ds-16 text-caption text-text-muted">
                  En código estas constantes viven en <span className="font-mono">tokens.css</span> como variables.
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Guía visual (zonas)</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  🟥 Sidebar (izquierda) · 🟨 Topbar (arriba) · 🟩 Content (resto)
                </div>

                <div className="mt-ds-12 font-mono text-caption text-text-muted">
                  Tip: en Figma, coloca rectángulos semitransparentes sobre el grid para visualizar zonas “reservadas”.
                </div>
              </div>
            </div>
          </Section>

          <Section
            id="ds02-templates"
            title="DS-02 · Templates Base (Variantes)"
            subtitle="Todas las pantallas deben partir de una de estas 3 plantillas (instancias)."
          >
            <div className="grid gap-ds-16 md:grid-cols-3">
              <div className="rounded-ds-lg border border-border-default bg-surface-2 p-ds-16">
                <div className="font-heading text-h3 text-text-primary">A) Standard Dashboard</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  Sidebar expandida (280) + Topbar visible + Content fluido.
                </div>
                <div className="mt-ds-12 text-caption text-text-muted">
                  Uso: listas, dashboard general, inventario.
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-default bg-surface-2 p-ds-16">
                <div className="font-heading text-h3 text-text-primary">B) Detailed View</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  Standard + Right Panel (420) para detalle sin salir.
                </div>
                <div className="mt-ds-12 text-caption text-text-muted">
                  Uso: seleccionar una tarea/mueble y ver specs, comentarios, adjuntos.
                </div>
              </div>

              <div className="rounded-ds-lg border border-border-default bg-surface-2 p-ds-16">
                <div className="font-heading text-h3 text-text-primary">C) Focus Mode</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  Sidebar colapsada (80) + Topbar visible + Content maximizado.
                </div>
                <div className="mt-ds-12 text-caption text-text-muted">
                  Uso: PDFs/planos, Gantt extensos, tablas con muchas columnas.
                </div>
              </div>
            </div>

            <div className="mt-ds-16 rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="text-body-sm text-text-primary">Equivalente técnico (React/CSS)</div>
              <div className="mt-ds-8 font-mono text-caption text-text-muted">
                Contenedor: padding-inline: 32px<br />
                Grid: display:grid; grid-template-columns: repeat(12, 1fr); gap: 24px;<br />
                Sidebar: width: 280px (o 80px); Topbar: height: 64px; Drawer: width: 420px;
              </div>
            </div>
          </Section>

          <Section
            id="ds02-sidebar"
            title="DS-02 · Sidebar Nav"
            subtitle="Sidebar expandida con selector de workspace y accesos fijos."
          >
            <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <div className="h-[360px] overflow-hidden rounded-ds-md border border-border-default bg-surface-1">
                <SidebarNav />
              </div>
            </div>
          </Section>

          <Section
            id="ds02-settings"
            title="DS-02 · Settings Shell"
            subtitle="Estructura 240px nav + content para pantallas de ajustes."
          >
            <SettingsShell>
              <div className="grid gap-ds-8">
                <div className="text-body-sm text-text-primary">Contenido de ejemplo</div>
                <div className="text-body-sm text-text-secondary">
                  Aquí renderizas formularios o listas según la sección activa.
                </div>
              </div>
            </SettingsShell>
          </Section>

          {/* ===DS-03 Components Library=== */}
          <Section
            id="ds03-rules"
            title="DS-03 · Components Library (Atoms)"
            subtitle="La caja de herramientas para construir el Task Manager. Estados (hover/focus) son críticos en dark mode."
          >
            <div className="grid gap-ds-12">
              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="font-heading text-h3 text-text-primary">3.1 Reglas de Oro (The Maderoso Way)</div>
                <ul className="mt-ds-12 list-disc pl-ds-24 text-body-sm text-text-secondary space-y-ds-8">
                  <li><span className="text-text-primary">Componente Maestro es Ley:</span> no edites botones sueltos en pantallas; ajusta el componente.</li>
                  <li><span className="text-text-primary">No “Detach Instance”:</span> si falta algo, crea una variante, no rompas el vínculo.</li>
                  <li><span className="text-text-primary">Auto Layout Sagrado:</span> el componente debe crecer con el contenido (labels largos, chips, etc.).</li>
                </ul>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Guía para frontend</div>
                <div className="mt-ds-8 text-body-sm text-text-secondary">
                  Estos componentes DS-03 en <span className="font-mono">src/components/ds03</span> están listos para reutilizarse
                  en pantallas reales (Inbox, Obras, Task Drawer). Ajustas tokens y variantes sin reescribir UI.
                </div>
              </div>
            </div>
          </Section>

          <Section id="ds03-button" title="A) Button" subtitle="Táctiles y sólidos. Variantes + estados.">
            <div className="grid gap-ds-16">
              <div className="flex flex-wrap items-center gap-ds-12">
                <DSButton variant="primary">Crear Orden</DSButton>
                <DSButton variant="secondary">Cancelar</DSButton>
                <DSButton variant="ghost">Enlace discreto</DSButton>
                <DSButton variant="destructive">Eliminar Proyecto</DSButton>
              </div>

              <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
                <div className="text-body-sm text-text-primary">Estados (simulación)</div>
                <div className="mt-ds-12 flex flex-wrap gap-ds-12">
                  <DSButton variant="primary" forceState="default">Default</DSButton>
                  <DSButton variant="primary" forceState="hover">Hover</DSButton>
                  <DSButton variant="primary" forceState="pressed">Pressed</DSButton>
                  <DSButton variant="primary" forceState="disabled">Disabled</DSButton>
                </div>
                <div className="mt-ds-12 text-caption text-text-muted">
                  En producción, Hover/Pressed se controlan por CSS (<span className="font-mono">hover: / active:</span>), el
                  <span className="font-mono"> forceState</span> es solo para el catálogo.
                </div>
              </div>
            </div>
          </Section>

          <Section id="ds03-iconbtn" title="B) Icon Button" subtitle="Herramientas rápidas (edit, trash, filter). Size 32/40.">
            <div className="flex flex-wrap items-center gap-ds-12">
              <DSIconButton size="sm" icon={<DSIcon name="edit" />} aria-label="Editar" />
              <DSIconButton size="sm" icon={<DSIcon name="trash" />} aria-label="Eliminar" />
              <DSIconButton size="md" icon={<DSIcon name="filter" />} aria-label="Filtros" />
              <DSIconButton size="md" icon={<DSIcon name="edit" />} forceState="hover" aria-label="Hover" />
              <DSIconButton size="md" icon={<DSIcon name="trash" />} forceState="pressed" aria-label="Pressed" />
              <DSIconButton size="md" icon={<DSIcon name="filter" />} forceState="disabled" aria-label="Disabled" />
            </div>
          </Section>

          <Section id="ds03-input" title="C) Input / TextField" subtitle="Medidas y materiales. Focus/Error y modo Mono para números.">
            <div className="grid gap-ds-16 md:grid-cols-2">
              <DSTextField
                label="Material"
                placeholder="Triplay 18mm"
                helperText="Ejemplo: MDF, Triplay, Encino."
                forceState="default"
              />
              <DSTextField
                label="Medida (Mono)"
                placeholder="2400mm"
                helperText="Usa Mono para lectura técnica."
                mono
                forceState="focus"
              />
              <DSTextField
                label="Costo"
                placeholder="$ 0.00"
                errorText="Formato inválido"
                mono
                forceState="error"
              />
              <DSTextField
                label="Deshabilitado"
                placeholder="No editable"
                forceState="disabled"
              />
            </div>
          </Section>

          <Section id="ds03-search" title="D) Search Field" subtitle="Topbar: ícono lupa + placeholder + badge Ctrl+K/⌘K.">
            <div className="max-w-xl">
              <DSSearchField placeholder="Buscar orden, cliente o ID..." badgeText="Ctrl+K" />
            </div>
          </Section>

          <Section id="ds03-binary" title="E) Checkbox & Switch" subtitle="Controles binarios (tareas / configuraciones).">
            <BinaryDemo />
          </Section>

          <Section id="ds03-chip" title="F) Chip / Tag" subtitle="Status (producción) + Priority (High/Medium/Low).">
            <div className="grid gap-ds-16">
              <div className="text-body-sm text-text-secondary">Status</div>
              <div className="flex flex-wrap gap-ds-12">
                <DSChip kind="status" value="todo" label="Por hacer" />
                <DSChip kind="status" value="in-progress" label="En Corte" />
                <DSChip kind="status" value="done" label="Terminado" />
                <DSChip kind="status" value="blocked" label="Falta Material" />
              </div>

              <div className="text-body-sm text-text-secondary">Priority</div>
              <div className="flex flex-wrap gap-ds-12">
                <DSChip kind="priority" value="high" label="Alta" />
                <DSChip kind="priority" value="medium" label="Media" />
                <DSChip kind="priority" value="low" label="Baja" />
              </div>
            </div>
          </Section>

          <Section id="ds03-badge" title="G) Badge" subtitle="Contadores (sidebar/notificaciones).">
            <div className="flex flex-wrap items-center gap-ds-12">
              <DSBadge value={3} />
              <DSBadge value={12} />
              <DSBadge value={"99+"} />
              <span className="text-body-sm text-text-secondary">Ejemplo: tareas pendientes en Inbox</span>
            </div>
          </Section>

          <Section id="ds03-avatar" title="H) Avatar" subtitle="Equipo / asignaciones. Fallback con iniciales.">
            <div className="flex flex-wrap items-center gap-ds-12">
              <DSAvatar size={24} name="Luis Rojas" />
              <DSAvatar size={32} name="Carmina Paredes" />
              <DSAvatar size={40} name="Fernando Calderón" />
              <span className="text-body-sm text-text-secondary">Sizes: 24 / 32 / 40</span>
            </div>
          </Section>

          <Section id="ds03-tabs" title="I) Tabs / Segmented Control" subtitle="Cambiar vista: Lista / Kanban / Calendario.">
            <TabsDemo />
          </Section>

          <Section id="ds03-tooltip" title="J) Tooltip" subtitle="Micro-ayuda (IDs cortados, iconos confusos).">
            <div className="flex items-center gap-ds-12">
              <DSTooltip content="Editar registro (atajo: E)">
                <span className="inline-flex">
                  <DSIconButton size="md" icon={<DSIcon name="edit" />} aria-label="Editar" />
                </span>
              </DSTooltip>

              <DSTooltip content="Filtrar por: prioridad, etiqueta, responsable">
                <span className="inline-flex">
                  <DSIconButton size="md" icon={<DSIcon name="filter" />} aria-label="Filtros" />
                </span>
              </DSTooltip>

              <span className="text-body-sm text-text-secondary">Pasa el mouse sobre los íconos.</span>
            </div>
          </Section>

          <Section id="ds03-richtext" title="K) Rich Text Editor" subtitle="Toolbar minima + estilos rt.">
            <DSRichTextEditor />
          </Section>

          <Section id="ds03-daterange" title="L) Date Range Picker" subtitle="Rango + hora + repeticion.">
            <div className="flex flex-wrap items-center gap-ds-16">
              <DSDateRangePicker />
            </div>
          </Section>

          <Section id="ds03-mentions" title="M) Mentions Input" subtitle="@ menciones con dropdown.">
            <DSMentionsInput
              placeholder="Ej: Revisar @CarpinteroA hoy #Mesa"
              items={[
                { id: "u1", name: "Carpintero A" },
                { id: "u2", name: "Operario B" },
                { id: "u3", name: "PM Studio" },
                { id: "u4", name: "Calidad" },
                { id: "u5", name: "Logistica" },
              ]}
            />
          </Section>

          <Section id="ds03-progress" title="N) Progress Bar" subtitle="Track + porcentaje.">
            <div className="grid gap-ds-16 md:grid-cols-2">
              <DSProgressBar value={24} />
              <DSProgressBar value={68} />
            </div>
          </Section>

          {/* ===== DS-04 Components: Task ===== */}
          <Section
            id="ds04-row"
            title="DS-04 · Task Row (List View)"
            subtitle="El estándar para inventario de tareas, cronogramas y pendientes. Incluye ID técnico y metadatos."
          >
            <TaskRowCatalogDemo />
          </Section>

          <Section
            id="ds04-card"
            title="DS-04 · Task Card (Kanban / Board View)"
            subtitle='La "hoja de viajero": una pieza moviéndose por estaciones (Diseño → Corte → Armado → Entrega).'
          >
            <TaskCardCatalogDemo />
          </Section>

          <Section
            id="ds04-props"
            title="DS-04 · Propiedades del Componente (Boolean Properties)"
            subtitle="Evita 50 variantes: controla slots con booleanos (Show Cover, Show ID, Is Blocked, Has Subtasks)."
          >
            <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
              <ul className="list-disc pl-ds-24 text-body-sm text-text-secondary space-y-ds-8">
                <li><span className="text-text-primary">Show Cover Image</span>: muestra/oculta preview de plano (Task Card).</li>
                <li><span className="text-text-primary">Show ID</span>: muestra/oculta #MAD-204 / #ORD-88.</li>
                <li><span className="text-text-primary">Is Blocked</span>: borde rojo + icono STOP (falta material).</li>
                <li><span className="text-text-primary">Has Subtasks</span>: muestra/oculta indicador 0/5.</li>
              </ul>
              <div className="mt-ds-12 text-caption text-text-muted">
                En React esto es equivalente a props booleanas; en Figma, a Boolean properties del componente.
              </div>
            </div>
          </Section>

          {/* ===DS-05 Panels/Drawers/Modals=== */}
          <Section id="ds05-modal" title="DS-05 · Base Modal" subtitle="Confirmaciones destructivas, forms cortos, alertas.">
            <DS05ModalDemo />
          </Section>

          <Section id="ds05-drawer" title="DS-05 · Base Drawer" subtitle="Detail Workspace: header sticky, body scroll, footer input sticky.">
            <DS05DrawerDemo />
          </Section>

          <Section id="ds05-cmdk" title="DS-05 · Command Palette (Ctrl+K)" subtitle="Navegación rápida, crear tareas, buscar clientes.">
            <DS05CommandDemo />
          </Section>

          <Section id="ds05-quickadd" title="DS-05 - Quick Add" subtitle="Captura rapida con tokens visuales.">
            <DS05QuickAddDemo />
          </Section>

          <Section id="ds05-toast" title="DS-05 · Toast / Snackbar" subtitle="Feedback asíncrono: success/error/warning/info con color bar.">
            <DS05ToastDemo />
          </Section>

          {/* ===DS-06 Icons/Status=== */}
          <Section id="ds06-icons" title="DS-06 · Icons + Toolset" subtitle="Outline consistente, stroke constante, tamaños 16/20/24.">
            <DS06IconsDemo />
          </Section>

          <Section id="ds06-new-icons" title="DS-06 - New Icons" subtitle="Nuevos simbolos y tamanos 16/20/24.">
            <DS06NewIconsDemo />
          </Section>

          <Section id="ds06-banner" title="DS-06 - System Banner" subtitle="Estados globales: offline/syncing/error.">
            <DS06BannerDemo />
          </Section>

          <Section id="ds06-status" title="DS-06 · Status System" subtitle="Estados de dominio para obra/taller + prioridad. Un lenguaje visual unificado.">
            <DS06StatusDemo />
          </Section>


        </div>
      </main>

      <footer className="border-t border-border-subtle bg-surface-1">
        <div className="mx-auto max-w-6xl px-ds-24 py-ds-16 text-caption text-text-muted">
          Catálogo DS listo: DS-01 + DS-02 en una sola página.
        </div>
      </footer>
    </div>
  );
}

function BinaryDemo() {
  const [checked, setChecked] = useState(true);
  const [sw, setSw] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-ds-24">
      <DSCheckbox checked={checked} onChange={setChecked} label='Marcar tarea "Lista"' />
      <DSSwitch value={sw} onChange={setSw} label='Notificar (config)' />
      <div className="text-caption text-text-muted">
        Checkbox: {checked ? "checked" : "unchecked"} · Switch: {sw ? "on" : "off"}
      </div>
    </div>
  );
}

function TabsDemo() {
  const [tab, setTab] = useState("list");
  return (
    <div className="flex flex-wrap items-center gap-ds-16">
      <DSSegmentedTabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "list", label: "Lista" },
          { value: "kanban", label: "Kanban" },
          { value: "calendar", label: "Calendario" },
        ]}
      />
      <span className="text-body-sm text-text-secondary">
        Vista seleccionada: <span className="font-mono">{tab}</span>
      </span>
    </div>
  );
}

function TaskRowCatalogDemo() {
  const [state, setState] = useState<TaskRowState>("default");
  const [checked, setChecked] = useState(false);

  const [showId, setShowId] = useState(true);
  const [showDrag, setShowDrag] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [dependencyBlocked, setDependencyBlocked] = useState(false);
  const [isRecurring, setIsRecurring] = useState(false);
  const [priority, setPriority] = useState<"" | "P1" | "P2" | "P3" | "P4">("");
  const [hasSubtasks, setHasSubtasks] = useState(true);
  const [alternate, setAlternate] = useState(true);

  const today = new Date();
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);

  return (
    <div className="grid gap-ds-16">
      {/* Controls */}
      <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
        <div className="text-body-sm text-text-primary">Controles (simulación de estados)</div>

        <div className="mt-ds-12 flex flex-wrap gap-ds-8">
          {(["default", "hover", "selected", "completed"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setState(s)}
              className={[
                "rounded-ds-md border px-ds-16 py-ds-8 text-body-sm",
                state === s
                  ? "border-border-focus bg-surface-1 text-text-primary"
                  : "border-border-default bg-surface-2 text-text-secondary hover:border-border-focus",
              ].join(" ")}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-ds-12 grid gap-ds-8 md:grid-cols-2">
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={showId} onChange={(e) => setShowId(e.target.checked)} />
            Show ID
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={showDrag} onChange={(e) => setShowDrag(e.target.checked)} />
            Drag Handle
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={isBlocked} onChange={(e) => setIsBlocked(e.target.checked)} />
            Is Blocked
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={dependencyBlocked} onChange={(e) => setDependencyBlocked(e.target.checked)} />
            Dependency Blocked
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={isRecurring} onChange={(e) => setIsRecurring(e.target.checked)} />
            Recurring
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={hasSubtasks} onChange={(e) => setHasSubtasks(e.target.checked)} />
            Has Subtasks
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={alternate} onChange={(e) => setAlternate(e.target.checked)} />
            Alternar bg neutral/900
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <span>Priority</span>
            <select
              className="rounded-ds-md border border-border-default bg-surface-2 px-ds-8 py-[4px] text-body-sm text-text-primary"
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
            >
              <option value="">Sin prioridad</option>
              <option value="P1">P1</option>
              <option value="P2">P2</option>
              <option value="P3">P3</option>
              <option value="P4">P4</option>
            </select>
          </label>
        </div>
      </div>

      {/* Preview */}
      <div className="rounded-ds-lg border border-border-subtle bg-surface-1">
        <TaskRow
          forceState={state}
          alternate={alternate}
          showDragHandle={showDrag}
          showId={showId}
          isBlocked={isBlocked}
          dependencyBlocked={dependencyBlocked}
          isRecurring={isRecurring}
          priority={priority || undefined}
          checked={checked}
          onCheckedChange={setChecked}
          taskId="#MAD-204"
          title="Cortar Tablero Melamina 18mm"
          subtitle="Proyecto Casa Lomas — Cocina"
          tags={[
            { label: "Corte", tone: "info" },
            { label: "Lijado", tone: "neutral" },
            { label: "Barniz", tone: "warning" },
          ]}
          dueDate={state === "completed" ? undefined : (isBlocked ? today : tomorrow)}
          subtasks={{ done: 3, total: 5 }}
          hasSubtasks={hasSubtasks}
          assignee={{ name: "Operario 7" }}
        />
      </div>

      {/* Build info (solo DS-04) */}
      <BuildInfo
        title="Desplegar: Cómo construir Task Row (completo)"
        figmaSteps={[
          "Crea un componente con Auto Layout horizontal (Fill width, min 48px). Padding 8px/16px y gap 16px.",
          "Arma 3 slots: Left (drag/checkbox/ID), Middle (title/subtitle/tags), Right (due/subtasks/avatar/more).",
          "El ID usa Type/Mono y color neutral/500. El título usa text/primary; en completed aplica strikethrough + text/muted.",
          "Crea propiedades booleanas: Show ID, Show Drag Handle, Is Blocked, Has Subtasks (ocultan/activan slots).",
          "Estados: hover (bg neutral/800 + borde izquierdo brand 2px), selected (brand 10%), completed (opacity 50).",
        ]}
        frontendSteps={[
          "Implementa un componente `TaskRow` que reciba props equivalentes a boolean properties (showId, isBlocked, hasSubtasks).",
          "Reutiliza átomos DS-03: Checkbox, Avatar, Chip, IconButton, Icon.",
          "Aplica estados con clases (hover/selected/completed) y evita duplicar componentes por variante.",
          "Implementa lógica de due date: hoy=warning, vencido=danger, futuro=neutral.",
        ]}
        notes={[
          "En listas grandes, usa `alternate` para alternar bg neutral/900 con transparente (escaneabilidad).",
          "No “detach”: si falta un slot, se agrega como boolean prop, no como variante nueva por cada combinación.",
        ]}
        codeSample={{
          label: "Uso típico (Frontend)",
          code: `import { TaskRow } from "@/components/ds04";

<TaskRow
  taskId="#MAD-204"
  showId
  showDragHandle
  title="Cortar Tablero Melamina 18mm"
  subtitle="Proyecto Casa Lomas — Cocina"
  tags={[{label:"Corte", tone:"info"}]}
  dueDate={new Date()}
  subtasks={{done:3,total:5}}
  hasSubtasks
  assignee={{name:"Operario 7"}}
  checked={done}
  onCheckedChange={setDone}
  isBlocked={false}
/>;`,
        }}
      />
    </div>
  );
}

function TaskCardCatalogDemo() {
  const [state, setState] = useState<TaskCardState>("default");
  const [variant, setVariant] = useState<"default" | "expanded">("default");

  const [showId, setShowId] = useState(true);
  const [showCover, setShowCover] = useState(true);
  const [urgent, setUrgent] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [hasSubtasks, setHasSubtasks] = useState(true);
  const customFields = [
    { k: "Cliente", v: "Casa Lomas" },
    { k: "Material", v: "Nogal" },
    { k: "Entrega", v: "05/04" },
    { k: "Costo", v: "$ 12,300" },
  ];

  return (
    <div className="grid gap-ds-16">
      {/* Controls */}
      <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
        <div className="text-body-sm text-text-primary">Controles (simulación de estados)</div>

        <div className="mt-ds-12 flex flex-wrap gap-ds-8">
          {(["default", "hover", "dragging"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setState(s)}
              className={[
                "rounded-ds-md border px-ds-16 py-ds-8 text-body-sm",
                state === s
                  ? "border-border-focus bg-surface-1 text-text-primary"
                  : "border-border-default bg-surface-2 text-text-secondary hover:border-border-focus",
              ].join(" ")}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-ds-12 grid gap-ds-8 md:grid-cols-2">
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={showId} onChange={(e) => setShowId(e.target.checked)} />
            Show ID
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={showCover} onChange={(e) => setShowCover(e.target.checked)} />
            Show Cover Image
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
            Urgent (priority dot)
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={isBlocked} onChange={(e) => setIsBlocked(e.target.checked)} />
            Is Blocked
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <input type="checkbox" checked={hasSubtasks} onChange={(e) => setHasSubtasks(e.target.checked)} />
            Has Subtasks
          </label>
          <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <span>Variant</span>
            <select
              className="rounded-ds-md border border-border-default bg-surface-2 px-ds-8 py-[4px] text-body-sm text-text-primary"
              value={variant}
              onChange={(e) => setVariant(e.target.value as any)}
            >
              <option value="default">default</option>
              <option value="expanded">expanded</option>
            </select>
          </label>
        </div>
      </div>

      {/* Preview */}
      <div className="flex flex-wrap gap-ds-24">
        <TaskCard
          forceState={state}
          showId={showId}
          orderId="#ORD-88"
          urgent={urgent}
          isBlocked={isBlocked}
          variant={variant}
          customFields={customFields}
          showCoverImage={showCover}
          coverLabel="Plano: Mesa comedor"
          tags={[
            { label: "Madera sólida", tone: "brand" },
            { label: "Barniz", tone: "warning" },
            { label: "Nogal", tone: "neutral" },
          ]}
          attachments={2}
          subtasks={{ done: 2, total: 4 }}
          hasSubtasks={hasSubtasks}
          assignee={{ name: "Carpintero A" }}
          widthPx={290}
          title="Mesa Comedor Nogal"
        />
      </div>

      <BuildInfo
        title="Desplegar: Cómo construir Task Card (completo)"
        figmaSteps={[
          "Componente con Auto Layout vertical: W 260–300, padding 12, gap 10, radius 8. Bg neutral/800, border neutral/700, elevation/1.",
          "Header horizontal (space-between): ID mono neutral/400 + priority dot (danger) + more menu.",
          "Body: title semibold; cover opcional (rectángulo 120px) con radius 4 y borde.",
          "Tags row: chips con gap 4px.",
          "Footer: separator opcional; meta izquierda (clip + checklist) y avatar derecha.",
          "Boolean properties: Show Cover Image, Show ID, Is Blocked, Has Subtasks.",
          "Estados: hover (border neutral/500 + elevación 2 + cursor grab), dragging (rotate 2°, border brand, elevation 3).",
        ]}
        frontendSteps={[
          "Implementa `TaskCard` con props booleanas equivalentes (showCoverImage, showId, isBlocked, hasSubtasks).",
          "Usa DS-03 atoms: Chip, Avatar, IconButton, Icon. El cover es un slot opcional.",
          "Estados `hover/dragging` se aplican por clases; en el catálogo se fuerzan con `forceState`.",
        ]}
        notes={[
          "Mantén `widthPx` configurable para columnas Kanban.",
          "No uses 50 variantes; la combinación de boolean props cubre los casos reales.",
        ]}
        codeSample={{
          label: "Uso típico (Kanban)",
          code: `import { TaskCard } from "@/components/ds04";

<TaskCard
  orderId="#ORD-88"
  showId
  urgent
  showCoverImage
  tags={[{label:"Madera sólida", tone:"brand"}]}
  attachments={2}
  subtasks={{done:2,total:4}}
  hasSubtasks
  assignee={{name:"Carpintero A"}}
  title="Mesa Comedor Nogal"
/>;`,
        }}
      />
    </div>
  );
}

function DS05ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-ds-16">
      <div className="flex flex-wrap items-center gap-ds-12">
        <Button variant="primary" onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Button variant="destructive" onClick={() => setOpen(true)}>Eliminar Proyecto…</Button>
      </div>

      <BaseModal
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
        title="Eliminar Proyecto"
        description="Esta acción es destructiva y no se puede deshacer."
        destructive
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        onConfirm={() => {}}
      >
        <div className="text-body-sm text-text-secondary">
          Se eliminarán tareas, adjuntos y registros asociados.
        </div>
      </BaseModal>

      <BuildInfo
        title="Desplegar: Cómo construir Base Modal"
        figmaSteps={[
          "Frame overlay con Scrim negro 60% (opcional blur 4px).",
          "Container 400/600px: bg surface-2, radius 12, border neutral/700, shadow elevation/3.",
          "Header: padding 24/24/16 con Title H3 + IconButton cerrar.",
          "Body: padding 0/24/24 con texto o inputs.",
          "Footer: padding 16/24, fondo ligeramente más oscuro (neutral/850), alineación derecha; botones secondary + primary.",
        ]}
        frontendSteps={[
          "Renderiza overlay fixed con scrim clickable + Escape para cerrar.",
          "Container con tamaños `sm/md` y slots: header/body/footer.",
          "Asegura consistencia de tokens: bg-surface-2, border neutral/700, shadow elevation/3.",
          "Usa DS-03 atoms: Button e IconButton.",
        ]}
      />
    </div>
  );
}

function DS05DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);

  return (
    <div className="grid gap-ds-16">
      <div className="flex flex-wrap items-center gap-ds-12">
        <Button variant="primary" onClick={() => setOpen(true)}>Abrir Drawer</Button>
        <label className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
          <input type="checkbox" checked={wide} onChange={(e) => setWide(e.target.checked)} />
          Extend (600px)
        </label>
      </div>

      <BaseDrawer
        open={open}
        onClose={() => setOpen(false)}
        width={wide ? "extended" : "default"}
        breadcrumb="Proyecto Lomas > Cocina"
        taskId="#MAD-104"
        title="Instalar Cocina Proyecto X"
        statusLabel="En Armado"
        assignee={{ name: "Carpintero A" }}
        specs={[
          { k: "Alto", v: "2400mm" },
          { k: "Ancho", v: "3200mm" },
          { k: "Profundo", v: "600mm" },
        ]}
        description="Verificar nivelación, ajustar herrajes y documentar con fotos antes de entrega."
        attachments={[
          { name: "Plano Cocina v3.pdf", type: "pdf" },
          { name: "Referencia acabado.jpg", type: "jpg" },
        ]}
        subtasks={[
          { label: "Confirmar medidas finales", done: true },
          { label: "Instalar herrajes", done: false },
          { label: "Tomar evidencias", done: false },
        ]}
        activity={[
          { who: "PM", text: "Se aprobó el plano v3.", when: "Ayer" },
          { who: "Operario 7", text: "Falta material: bisagras.", when: "Hoy" },
        ]}
      />

      <BuildInfo
        title="Desplegar: Cómo construir Base Drawer"
        figmaSteps={[
          "Componente fijo a la derecha: width 420/600, height 100vh.",
          "Estilo: bg surface-1, border-left neutral/700, shadow elevation/3.",
          "Header sticky: breadcrumbs + ID mono + acciones.",
          "Body scroll: hero (title + chip + assignee), specs grid mono, adjuntos, subtasks, activity feed.",
          "Footer sticky: input de comentario + botón enviar.",
        ]}
        frontendSteps={[
          "Overlay con scrim y panel `aside` fixed right.",
          "Dentro: header sticky, body con overflow-y-auto, footer sticky bottom.",
          "Props para width default/extended y data (specs, attachments, subtasks, activity).",
          "Reusar DS-03 atoms para consistencia.",
        ]}
      />
    </div>
  );
}

function DS05CommandDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === "k";
      if ((e.ctrlKey || e.metaKey) && isK) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="grid gap-ds-16">
      <div className="flex flex-wrap items-center gap-ds-12">
        <Button variant="primary" onClick={() => setOpen(true)}>Abrir Command Palette</Button>
        <span className="text-body-sm text-text-secondary">Atajo: Ctrl+K / ⌘K</span>
      </div>

      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        items={[
          { label: "Ir a Proyecto Lomas", description: "Navegación", shortcut: "↵" },
          { label: "Crear Tarea", description: "Workflows", shortcut: "Cmd+N" },
          { label: "Buscar Cliente", description: "CRM", shortcut: "Cmd+F" },
          { label: "Abrir Inventario", description: "Almacén", shortcut: "Cmd+I" },
        ]}
      />

      <BuildInfo
        title="Desplegar: Cómo construir Command Palette"
        figmaSteps={[
          "Container centrado (top 20%), ancho 640px, estilo tipo modal sin header/footer explícitos.",
          "Input 56px con lupa grande; tipografía H3 (Barlow); placeholder limpio.",
          "Lista max 400px scroll. Item activo: bg brand 15% + borde izquierdo brand 2px.",
          "Footer hints: ‘↑↓, ↵, Esc’.",
        ]}
        frontendSteps={[
          "Overlay fixed + panel. Input con autofocus.",
          "Filtrar items por query y controlar índice activo con ArrowUp/Down.",
          "Enter ejecuta acción (navegar/crear). Esc cierra.",
          "Hotkey global Ctrl/⌘+K para abrir.",
        ]}
      />
    </div>
  );
}

function DS05QuickAddDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isJ = e.key.toLowerCase() === "j";
      if ((e.ctrlKey || e.metaKey) && isJ) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="grid gap-ds-12">
      <div className="flex flex-wrap items-center gap-ds-12">
        <Button variant="primary" onClick={() => setOpen(true)}>Abrir Quick Add</Button>
        <span className="text-body-sm text-text-secondary">Atajo: Ctrl+J / Cmd+J</span>
      </div>

      <QuickAddModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function DS05ToastDemo() {
  const { push } = useToast();

  return (
    <div className="grid gap-ds-16">
      <div className="flex flex-wrap items-center gap-ds-12">
        <Button
          variant="primary"
          onClick={() => push({ variant: "success", title: "Tarea guardada", subtitle: "Se sincronizó correctamente." })}
        >
          Success
        </Button>

        <Button
          variant="destructive"
          onClick={() =>
            push({
              variant: "error",
              title: "Error de conexión",
              subtitle: "No se pudo guardar.",
              actionLabel: "Reintentar",
              onAction: () => {},
            })
          }
        >
          Error
        </Button>

        <Button
          variant="secondary"
          onClick={() => push({ variant: "warning", title: "Atención", subtitle: "Faltan campos obligatorios." })}
        >
          Warning
        </Button>

        <Button
          variant="ghost"
          onClick={() => push({ variant: "info", title: "Información", subtitle: "Nuevo comentario en la tarea." })}
        >
          Info
        </Button>
      </div>

      <BuildInfo
        title="Desplegar: Cómo construir Toast / Snackbar"
        figmaSteps={[
          "Toast fijo bottom-right (desktop). Container: bg neutral/900, radius 8, border neutral/700.",
          "Barra vertical izquierda 4px por variante (success/error/warning/info).",
          "Estructura: [ColorBar][Icon][Title+Subtitle][Action][Close].",
          "Animación: slide up + fade in.",
        ]}
        frontendSteps={[
          "Provider global con estado de toasts y auto-dismiss.",
          "Viewport fixed y stack de toasts (máx 3–4).",
          "Props: variant, title, subtitle, actionLabel/onAction, duration.",
          "Animación por keyframes o transición transform/opacity.",
        ]}
      />
    </div>
  );
}

function DS06IconsDemo() {
  const [size, setSize] = useState<16 | 20 | 24>(20);
  const [stroke, setStroke] = useState<1.5 | 2>(2);

  const icons: Array<[string, any]> = [
    ["Search", "search"],
    ["Bell", "bell"],
    ["Bell-Active", "bell-active"],
    ["Settings", "settings"],
    ["User", "user"],
    ["Menu", "menu"],
    ["Grid", "grid"],
    ["Plus", "plus"],
    ["Check", "check"],
    ["Close", "close"],
    ["Edit", "edit"],
    ["Trash", "trash"],
    ["More", "more-horizontal"],
    ["Chevron Down", "chevron-down"],
    ["Chevron Right", "chevron-right"],
    ["Chevron Left", "chevron-left"],
    ["Filter", "filter"],
    ["Calendar", "calendar"],
    ["Timeline", "timeline"],
    ["Report", "report"],
    ["Archive", "archive"],
    ["File", "file"],
    ["Measure/Ruler", "ruler"],
    ["Truck", "truck"],
  ];

  return (
    <div className="grid gap-ds-16">
      <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
        <div className="text-body-sm text-text-primary">Controles</div>

        <div className="mt-ds-12 flex flex-wrap items-center gap-ds-16">
          <div className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <span>Tamaño</span>
            {[16, 20, 24].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s as any)}
                className={[
                  "rounded-ds-md border px-ds-16 py-ds-8",
                  size === s
                    ? "border-border-focus bg-surface-1 text-text-primary"
                    : "border-border-default bg-surface-2 text-text-secondary hover:border-border-focus",
                ].join(" ")}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-ds-12 text-body-sm text-text-secondary">
            <span>Stroke</span>
            {[1.5, 2].map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => setStroke(sw as any)}
                className={[
                  "rounded-ds-md border px-ds-16 py-ds-8",
                  stroke === sw
                    ? "border-border-focus bg-surface-1 text-text-primary"
                    : "border-border-default bg-surface-2 text-text-secondary hover:border-border-focus",
                ].join(" ")}
              >
                {sw}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-ds-12 md:grid-cols-3">
        {icons.map(([label, name]) => (
          <div key={label} className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
            <div className="flex items-center justify-between">
              <div className="text-body-sm text-text-primary">{label}</div>
              <div className="rounded-ds-md border border-border-default bg-surface-1 p-ds-8 text-text-primary">
                <DSIcon name={name} size={size} strokeWidth={stroke} />
              </div>
            </div>
            <div className="mt-ds-8 font-mono text-caption text-text-muted">{name}</div>
          </div>
        ))}
      </div>

      <BuildInfo
        title="Desplegar: Cómo construir Icon Set (Figma + Frontend)"
        figmaSteps={[
          'Crea 3 frames maestros: "Icons/16", "Icons/20", "Icons/24".',
          "Cada icono debe vivir dentro de un frame cuadrado (16x16 / 20x20 / 24x24) para export consistente.",
          "Estilo Outline: stroke constante (1.5px o 2px). Evita mezclar grosores.",
          "Alineación óptica: centra formas y ajusta curvas para que se sientan balanceadas (especial en 16px).",
          "Define variantes cuando aplique (Bell vs Bell-Active con dot).",
        ]}
        frontendSteps={[
          "Centraliza íconos en un solo componente (`ds06/Icon.tsx`) con `name`, `size` (16/20/24) y `strokeWidth` (1.5/2).",
          "Re-exporta en DS-03 para evitar duplicidad y mantener consistencia global.",
          "Convención: viewBox 24x24, escala por `width/height`, stroke = currentColor.",
          "Uso: `className` controla color (text-neutral-400, text-text-primary, etc.).",
        ]}
        notes={[
          "Recomendación de librería si prefieres vendor: Heroicons Outline o Phosphor. Si migras, conserva tamaños 16/20/24 y stroke consistente.",
          "Aunque uses librería externa, mantén un wrapper `DSIcon` para no acoplar el UI a un vendor.",
        ]}
      />
    </div>
  );
}

function DS06NewIconsDemo() {
  const sizes = [16, 20, 24] as const;
  const icons: Array<[string, any]> = [
    ["Repeat", "repeat"],
    ["Lock", "lock"],
    ["Link Break", "link-break"],
    ["Inbox", "inbox"],
    ["Copy", "copy"],
    ["Flag", "flag"],
    ["Matrix", "matrix"],
    ["History", "history"],
  ];

  return (
    <div className="grid gap-ds-12 md:grid-cols-2">
      {icons.map(([label, name]) => (
        <div key={name} className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
          <div className="text-body-sm text-text-primary">{label}</div>
          <div className="mt-ds-8 flex items-center gap-ds-12">
            {sizes.map((s) => (
              <div key={s} className="rounded-ds-md border border-border-default bg-surface-1 p-ds-8">
                <DSIcon name={name} size={s} />
              </div>
            ))}
          </div>
          <div className="mt-ds-8 font-mono text-caption text-text-muted">{name}</div>
        </div>
      ))}
    </div>
  );
}

function DS06BannerDemo() {
  return (
    <div className="grid gap-ds-12">
      <SystemBanner variant="offline" onClose={() => {}} />
      <SystemBanner variant="syncing" onClose={() => {}} />
      <SystemBanner variant="error" onRetry={() => {}} onClose={() => {}} />
    </div>
  );
}

function DS06StatusDemo() {
  const statusEntries = Object.entries(TASK_STATUS);
  const prioEntries = Object.entries(PRIORITY);

  return (
    <div className="grid gap-ds-16">
      <div className="rounded-ds-lg border border-border-subtle bg-surface-2 p-ds-16">
        <div className="text-body-sm text-text-primary">Estados de Dominio (Obra/Taller)</div>
        <div className="mt-ds-12 flex flex-wrap gap-ds-12">
          {statusEntries.map(([k, def]) => (
            <StatusPill key={k} label={def.label} tone={def.tone as any} icon={def.icon as any} />
          ))}
        </div>

        <div className="mt-ds-16 text-body-sm text-text-primary">Prioridad</div>
        <div className="mt-ds-12 flex flex-wrap gap-ds-12">
          {prioEntries.map(([k, def]) => (
            <StatusPill key={k} label={def.label} tone={def.tone as any} icon="chevron-right" />
          ))}
        </div>

        <div className="mt-ds-12 text-caption text-text-muted">
          Regla: el estado comunica “fase de taller”; la prioridad comunica “urgencia operativa”.
        </div>
      </div>

      <BuildInfo
        title="Desplegar: Cómo construir Status System"
        figmaSteps={[
          "Define un set pequeño de tonos semánticos (success/warning/danger/info/neutral/brand).",
          "Crea chips oficiales para status de dominio (no “inventar” colores por pantalla).",
          "Asigna icono y label a cada estado (ej. En Corte → ruler, Falta Material → stop).",
          "Para prioridad, usa una convención separada: High/Medium/Low con tonos consistentes.",
          "Documenta reglas de uso: status = fase; priority = urgencia; blocked siempre danger.",
        ]}
        frontendSteps={[
          "Crea un mapping único (`ds06/status.ts`) que sea la fuente de verdad (key → label/tone/icon).",
          "Usa un componente `StatusPill` para renderizar el estado en TaskRow, Drawer, Cards, Reportes.",
          "Evita hardcode de texto/color en pantallas: solo consumes claves (statusKey/priorityKey).",
          "Alinea colores con tokens DS-01 (`--chip-*` y `text-status-*`).",
        ]}
        notes={[
          "Esto reduce bugs de UI: un estado nuevo se agrega en un solo archivo y se ve igual en todo el producto.",
          "Cuando conectes datos reales, guarda solo la key (ej. `in_corte`) y renderiza con el mapping.",
        ]}
      />
    </div>
  );
}
