import { React } from "./runtime"

/**
 * Shared DSH Isla UI design tokens and component styles for dsh-isla-onebot.
 * Keep token values aligned with `dsh-isla-memory/src/ui/styles.ts` so both
 * plugins render as one cohesive native-DSH family in Light and Dark themes.
 */

const STYLE_ELEMENT_ID = "dsh-isla-onebot-ui-styles"

/** Unified monospace stack that avoids Windows zh-CN falling back to SimSun. */
export const monoFont =
  '"Cascadia Mono", "JetBrains Mono", Consolas, var(--dsw-font-mono, ui-monospace), SFMono-Regular, Menlo, Monaco, monospace'

/** Shared visual tokens derived strictly from DSH semantic CSS variables. */
export const tokens = {
  maxWidth: 960,
  controlHeight: 34,
  radiusSm: 6,
  radiusMd: 8,
  radiusTile: 9,
  radiusCard: 12,
  radiusDialog: 14,
  border: "1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 82%, transparent)",
  borderSubtle: "1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 52%, transparent)",
  borderControl: "1px solid var(--dsw-alias-border-l2)",
  surfaceTile: "color-mix(in srgb, var(--dsw-alias-label-primary) 3.4%, transparent)",
  surfaceTileHover: "color-mix(in srgb, var(--dsw-alias-label-primary) 5.8%, transparent)",
  surfaceControl:
    "color-mix(in srgb, var(--dsw-alias-label-primary) 2.5%, var(--dsw-alias-bg-base))",
  cardShadow: "0 1px 2px color-mix(in srgb, #000 3.5%, transparent)",
  dockShadow:
    "0 10px 30px color-mix(in srgb, #000 13%, transparent), 0 1px 3px color-mix(in srgb, #000 6%, transparent)"
} as const

const SCOPED_CSS = `
.dsh-ob-scroll {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 34%, transparent) transparent;
}
.dsh-ob-scroll::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.dsh-ob-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.dsh-ob-scroll::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 34%, transparent);
}
.dsh-ob-tab {
  position: relative;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.dsh-ob-tab:hover {
  color: var(--dsw-alias-label-primary) !important;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.2%, transparent) !important;
}
.dsh-ob-tab:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.dsh-ob-input {
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}
.dsh-ob-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
  opacity: 0.78;
}
.dsh-ob-input:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 55%, var(--dsw-alias-border-l2)) !important;
}
.dsh-ob-input:focus {
  outline: none;
  background: var(--dsw-alias-bg-base) !important;
  border-color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent);
}
.dsh-ob-input[aria-invalid="true"]:focus {
  background: var(--dsw-alias-bg-base) !important;
  border-color: var(--dsw-alias-label-error) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-label-error) 16%, transparent);
}
.dsh-ob-control {
  transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}
.dsh-ob-control:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 55%, var(--dsw-alias-border-l2)) !important;
  background: var(--dsw-alias-bg-base) !important;
}
.dsh-ob-control:focus-visible {
  outline: none;
  background: var(--dsw-alias-bg-base) !important;
  border-color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent);
}
.dsh-ob-accent-btn {
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.dsh-ob-accent-btn:not(:disabled):hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, var(--dsw-alias-bg-base)) !important;
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, transparent) !important;
}
.dsh-ob-accent-btn:not(:disabled):active {
  transform: scale(0.985);
}
.dsh-ob-accent-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.dsh-ob-btn {
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.dsh-ob-btn:not(:disabled):hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 55%, var(--dsw-alias-border-l2)) !important;
  color: var(--dsw-alias-label-primary) !important;
}
.dsh-ob-btn:not(:disabled):active {
  transform: scale(0.985);
}
.dsh-ob-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.dsh-ob-icon-btn {
  transition: background-color 0.14s ease, color 0.14s ease;
}
.dsh-ob-icon-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  color: var(--dsw-alias-label-primary) !important;
}
.dsh-ob-icon-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
.dsh-ob-tile {
  transition: background-color 0.14s ease;
}
.dsh-ob-tile:hover {
  background: ${tokens.surfaceTileHover} !important;
}
.dsh-ob-row-hover {
  transition: background-color 0.12s ease;
}
.dsh-ob-row-hover:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2.6%, transparent);
}
.dsh-ob-card-hover {
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.dsh-ob-card-hover:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 45%, var(--dsw-alias-border-l2)) !important;
  box-shadow: 0 2px 8px color-mix(in srgb, #000 6%, transparent);
}
.dsh-ob-chip {
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.dsh-ob-chip:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 55%, var(--dsw-alias-border-l2)) !important;
}
.dsh-ob-jump:hover {
  opacity: 0.85;
}
.dsh-ob-jump:focus-visible {
  outline: 2px solid var(--dsw-alias-label-error);
  outline-offset: 2px;
  border-radius: 4px;
}
.dsh-ob-status-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 640px) {
  .dsh-ob-status-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 420px) {
  .dsh-ob-status-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@keyframes dsh-ob-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 35%, transparent);
  }
  50% {
    box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 0%, transparent);
  }
}
@keyframes dsh-ob-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes dsh-ob-panel-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes dsh-ob-dock-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes dsh-ob-drawer-in {
  from { opacity: 0; transform: translateX(18px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes dsh-ob-dialog-in {
  from { opacity: 0; transform: scale(0.98) translateY(6px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.dsh-ob-pulse {
  animation: dsh-ob-pulse 2.2s ease-in-out infinite;
}
.dsh-ob-fade-in {
  animation: dsh-ob-fade-in 0.15s ease-out;
}
.dsh-ob-panel-in {
  animation: dsh-ob-panel-in 0.16s ease-out;
}
.dsh-ob-dock-in {
  animation: dsh-ob-dock-in 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}
.dsh-ob-drawer-in {
  animation: dsh-ob-drawer-in 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}
.dsh-ob-dialog-in {
  animation: dsh-ob-dialog-in 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-ob-pulse,
  .dsh-ob-fade-in,
  .dsh-ob-panel-in,
  .dsh-ob-dock-in,
  .dsh-ob-drawer-in,
  .dsh-ob-dialog-in {
    animation: none !important;
  }
}
`

/** Mount the scoped stylesheet once in the browser document. */
export function useOneBotStyles(): void {
  React.useEffect(() => {
    if (typeof document === "undefined" || document.head === null) return
    const existing = document.getElementById(STYLE_ELEMENT_ID)
    if (existing !== null) {
      if (existing.textContent !== SCOPED_CSS) existing.textContent = SCOPED_CSS
      return
    }
    const style = document.createElement("style")
    style.id = STYLE_ELEMENT_ID
    style.textContent = SCOPED_CSS
    document.head.appendChild(style)
  }, [])
}

const controlFill = {
  boxSizing: "border-box",
  height: tokens.controlHeight,
  border: tokens.borderControl,
  borderRadius: tokens.radiusMd,
  background: tokens.surfaceControl,
  color: "var(--dsw-alias-label-primary)",
  font: "inherit",
  fontSize: 13,
  lineHeight: "20px"
} as const

export const styles = {
  /** The main-column page frame: full height, its own scroll viewport. */
  panel: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    background: "var(--dsw-alias-bg-base)"
  } as const,
  panelScroll: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto"
  } as const,
  /** Centred 960px column matching dsh-isla-memory page rhythm. */
  panelContent: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
    boxSizing: "border-box",
    maxWidth: tokens.maxWidth,
    width: "100%",
    margin: "0 auto",
    padding: "26px 28px 44px"
  } as const,
  page: {
    display: "flex",
    flexDirection: "column",
    gap: 18
  } as const,
  headingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap"
  } as const,
  headingGroup: {
    display: "flex",
    alignItems: "center",
    gap: 13,
    minWidth: 0
  } as const,
  headingIcon: {
    flex: "none",
    width: 40,
    height: 40,
    borderRadius: 11,
    background:
      "color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, var(--dsw-alias-bg-layer-2))",
    border:
      "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent)",
    color: "var(--dsw-alias-state-business-primary)",
    boxShadow:
      "0 1px 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  } as const,
  headingText: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    minWidth: 0
  } as const,
  heading: {
    margin: 0,
    fontSize: 18,
    fontWeight: 600,
    lineHeight: 1.35,
    letterSpacing: "-0.015em",
    color: "var(--dsw-alias-label-primary)"
  } as const,
  headingSub: {
    margin: 0,
    fontSize: 12.5,
    lineHeight: 1.45,
    color: "var(--dsw-alias-label-tertiary)"
  } as const,
  headerActionBtn: {
    appearance: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: tokens.controlHeight,
    padding: "0 13px",
    borderRadius: 9,
    whiteSpace: "nowrap",
    flexShrink: 0,
    font: "inherit",
    fontSize: 12.5,
    fontWeight: 600,
    border:
      "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, transparent)",
    background:
      "color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, var(--dsw-alias-bg-base))",
    color: "var(--dsw-alias-state-business-primary)",
    cursor: "pointer"
  } as const,
  inlineBtn: (disabled = false) =>
    ({
      appearance: "none",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      height: tokens.controlHeight,
      padding: "0 12px",
      borderRadius: tokens.radiusMd,
      border: tokens.borderControl,
      background: tokens.surfaceControl,
      color: "var(--dsw-alias-label-primary)",
      font: "inherit",
      fontSize: 12.5,
      fontWeight: 500,
      whiteSpace: "nowrap",
      flexShrink: 0,
      opacity: disabled ? 0.55 : 1,
      cursor: disabled ? "default" : "pointer"
    }) as const,
  toolbarBtn: (disabled = false) =>
    ({
      appearance: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 30,
      padding: "0 11px",
      borderRadius: tokens.radiusMd,
      border: tokens.border,
      background: tokens.surfaceControl,
      color: "var(--dsw-alias-label-secondary)",
      font: "inherit",
      fontSize: 12,
      fontWeight: 500,
      whiteSpace: "nowrap",
      opacity: disabled ? 0.55 : 1,
      cursor: disabled ? "default" : "pointer"
    }) as const,
  buttonContent: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6
  } as const,
  notice: (tone: "error" | "warn" | "muted" = "muted") =>
    ({
      margin: 0,
      padding: "10px 14px",
      border:
        tone === "error"
          ? "1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent)"
          : tone === "warn"
            ? "1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent)"
            : "1px solid transparent",
      borderRadius: tokens.radiusTile,
      fontSize: 12.5,
      lineHeight: 1.55,
      background:
        tone === "error"
          ? "color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-2))"
          : tone === "warn"
            ? "color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-2))"
            : tokens.surfaceTile,
      color:
        tone === "error"
          ? "var(--dsw-alias-label-error)"
          : tone === "warn"
            ? "var(--dsw-alias-state-warn-label)"
            : "var(--dsw-alias-label-secondary)"
    }) as const,
  /** Pure underline tab strip matching dsh-isla-memory. */
  tabBar: {
    display: "flex",
    alignItems: "stretch",
    gap: 4,
    borderBottom: tokens.borderSubtle,
    overflowX: "auto",
    scrollbarWidth: "none"
  } as const,
  tab: (active: boolean) =>
    ({
      position: "relative",
      appearance: "none",
      flex: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 38,
      padding: "0 12px",
      border: 0,
      borderRadius: "8px 8px 0 0",
      background: "transparent",
      font: "inherit",
      fontSize: 13,
      fontWeight: active ? 600 : 500,
      whiteSpace: "nowrap",
      color: active ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-tertiary)",
      cursor: "pointer"
    }) as const,
  tabIndicator: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 0,
    height: 2,
    borderRadius: 999,
    background: "var(--dsw-alias-state-business-primary)"
  } as const,
  tabIcon: (active: boolean) =>
    ({
      display: "inline-flex",
      color: active ? "var(--dsw-alias-state-business-primary)" : "var(--dsw-alias-label-tertiary)",
      transition: "color 0.14s ease"
    }) as const,
  tabBadge: (error: boolean) =>
    ({
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 11,
      fontWeight: 600,
      fontVariantNumeric: "tabular-nums",
      lineHeight: 1,
      height: 17,
      minWidth: 17,
      padding: "0 5px",
      borderRadius: 999,
      textAlign: "center",
      background: error
        ? "var(--dsw-alias-state-error-primary)"
        : "color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent)",
      color: error ? "var(--dsw-alias-bg-base)" : "var(--dsw-alias-state-business-primary)"
    }) as const,
  /** The active group body: clean container holding grouped cards. */
  tabPanel: {
    display: "flex",
    flexDirection: "column",
    gap: 14
  } as const,
  sectionCard: {
    display: "flex",
    flexDirection: "column",
    border: tokens.border,
    borderRadius: tokens.radiusCard,
    background: "var(--dsw-alias-bg-layer-2)",
    boxShadow: tokens.cardShadow,
    overflow: "hidden"
  } as const,
  tabHint: {
    margin: 0,
    padding: "10px 14px",
    borderRadius: tokens.radiusTile,
    background: tokens.surfaceTile,
    fontSize: 12.5,
    lineHeight: 1.55,
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  /** Conversation drawer, opened from the heading action. */
  drawerScrim: {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    background: "rgba(0, 0, 0, 0.34)",
    backdropFilter: "blur(2px)"
  } as const,
  drawer: {
    position: "fixed",
    top: 0,
    right: 0,
    bottom: 0,
    zIndex: 101,
    width: "min(100%, 476px)",
    display: "flex",
    flexDirection: "column",
    borderLeft: tokens.border,
    background: "var(--dsw-alias-bg-layer-1)",
    boxShadow: "-16px 0 44px color-mix(in srgb, #000 22%, transparent)"
  } as const,
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 18px",
    borderBottom: tokens.borderSubtle
  } as const,
  drawerTitle: {
    flex: 1,
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: "-0.01em",
    color: "var(--dsw-alias-label-primary)"
  } as const,
  drawerBody: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    padding: "14px 16px",
    gap: 10
  } as const,
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    padding: "14px 18px",
    borderTop: tokens.borderSubtle
  } as const,
  fieldFirst: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    padding: "14px 18px"
  } as const,
  fieldSwitch: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 18px",
    borderTop: tokens.borderSubtle
  } as const,
  fieldSwitchFirst: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 18px"
  } as const,
  rowInline: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 18px",
    borderTop: tokens.borderSubtle
  } as const,
  rowInlineFirst: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 18px"
  } as const,
  rowText: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 3
  } as const,
  rowControl: {
    flex: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    maxWidth: 280
  } as const,
  labelRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7
  } as const,
  dirtyDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    flex: "none",
    background: "var(--dsw-alias-state-business-primary)"
  } as const,
  menuTrigger: {
    ...controlFill,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    minWidth: 188,
    maxWidth: 260,
    padding: "0 11px",
    cursor: "pointer"
  } as const,
  controlInput: (width: number, invalid: boolean, disabled: boolean, mono = false) =>
    ({
      ...controlFill,
      width,
      padding: "0 11px",
      border: invalid ? "1px solid var(--dsw-alias-label-error)" : tokens.borderControl,
      fontFamily: mono ? monoFont : "inherit",
      fontSize: mono ? 12.5 : 13,
      fontVariantNumeric: "tabular-nums",
      cursor: disabled ? "default" : "text",
      opacity: disabled ? 0.58 : 1
    }) as const,
  label: {
    fontSize: 13.5,
    fontWeight: 500,
    lineHeight: 1.45,
    color: "var(--dsw-alias-label-primary)"
  } as const,
  hint: (invalid: boolean) =>
    ({
      margin: 0,
      fontSize: 12,
      lineHeight: 1.55,
      color: invalid ? "var(--dsw-alias-label-error)" : "var(--dsw-alias-label-tertiary)"
    }) as const,
  input: (invalid: boolean, disabled: boolean, mono = false, multiline = false) =>
    ({
      boxSizing: "border-box",
      width: "100%",
      height: multiline ? undefined : tokens.controlHeight,
      minHeight: multiline ? 80 : tokens.controlHeight,
      border: invalid ? "1px solid var(--dsw-alias-label-error)" : tokens.borderControl,
      borderRadius: tokens.radiusMd,
      background: tokens.surfaceControl,
      color: "var(--dsw-alias-label-primary)",
      font: "inherit",
      fontFamily: mono ? monoFont : "inherit",
      fontSize: mono ? 12.5 : 13,
      lineHeight: multiline ? 1.55 : "20px",
      padding: multiline ? "8px 11px" : "0 11px",
      resize: multiline ? "vertical" : "none",
      opacity: disabled ? 0.58 : 1
    }) as const,
  secretField: {
    position: "relative",
    display: "flex",
    alignItems: "center"
  } as const,
  secretToggle: {
    position: "absolute",
    top: "50%",
    right: 4,
    transform: "translateY(-50%)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 26,
    height: 26,
    padding: 0,
    border: 0,
    borderRadius: tokens.radiusSm,
    background: "transparent",
    color: "var(--dsw-alias-label-tertiary)",
    cursor: "pointer"
  } as const,
  truncate: {
    display: "inline-block",
    maxWidth: 210,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    verticalAlign: "bottom"
  } as const,
  statusCard: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    padding: "14px 16px 16px",
    border: tokens.border,
    borderRadius: tokens.radiusCard,
    background: "var(--dsw-alias-bg-layer-2)",
    boxShadow: tokens.cardShadow
  } as const,
  statusHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
    paddingBottom: 11,
    borderBottom: tokens.borderSubtle
  } as const,
  statusPill: (color: string, active: boolean) =>
    ({
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      height: 26,
      padding: "0 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1,
      color,
      background: active ? `color-mix(in srgb, ${color} 11%, transparent)` : tokens.surfaceTile,
      border: active
        ? `1px solid color-mix(in srgb, ${color} 24%, transparent)`
        : "1px solid transparent"
    }) as const,
  statusMetaRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap"
  } as const,
  statusTag: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    padding: "0 8px",
    borderRadius: tokens.radiusSm,
    background: tokens.surfaceTile,
    fontSize: 11.5,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  statusCell: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: "10px 13px",
    borderRadius: tokens.radiusTile,
    background: tokens.surfaceTile,
    minWidth: 0
  } as const,
  statusKey: {
    fontSize: 11.5,
    fontWeight: 500,
    lineHeight: 1.35,
    color: "var(--dsw-alias-label-tertiary)"
  } as const,
  statusValue: {
    fontSize: 13.5,
    lineHeight: 1.4,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
    color: "var(--dsw-alias-label-primary)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  } as const,
  dot: (color: string) =>
    ({
      width: 7,
      height: 7,
      flex: "none",
      borderRadius: 999,
      color,
      background: color
    }) as const,
  saveDock: {
    position: "sticky",
    bottom: 14,
    zIndex: 4,
    marginTop: 4,
    display: "flex",
    flexDirection: "column",
    gap: 8
  } as const,
  saveBar: (tone: "dirty" | "error" | "ok") =>
    ({
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 14px",
      borderRadius: tokens.radiusCard,
      border:
        tone === "error"
          ? "1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 34%, var(--dsw-alias-border-l2))"
          : tone === "ok"
            ? "1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 34%, var(--dsw-alias-border-l2))"
            : "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, var(--dsw-alias-border-l2))",
      background: "color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, transparent)",
      backdropFilter: "blur(10px)",
      boxShadow: tokens.dockShadow
    }) as const,
  saveBarStatus: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 8
  } as const,
  saveBarText: {
    flex: 1,
    margin: 0,
    fontSize: 12.5,
    fontWeight: 500,
    lineHeight: 1.5,
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  /** The error-state copy doubles as a jump to the tab holding the bad field. */
  saveBarJump: {
    flex: 1,
    margin: 0,
    padding: 0,
    border: 0,
    background: "none",
    font: "inherit",
    fontSize: 12.5,
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: "left",
    color: "var(--dsw-alias-label-error)",
    textDecoration: "underline",
    cursor: "pointer"
  } as const,
  confirm: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    flexWrap: "wrap",
    padding: "12px 16px",
    border: "1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 48%, transparent)",
    borderRadius: tokens.radiusCard,
    background:
      "color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, var(--dsw-alias-bg-layer-1))",
    backdropFilter: "blur(10px)",
    boxShadow: tokens.dockShadow
  } as const,
  confirmTitle: {
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontSize: 13.5,
    fontWeight: 600,
    color: "var(--dsw-alias-state-warn-label)"
  } as const,
  confirmActions: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
    flexShrink: 0
  } as const,
  /** One read-only command entry: text on the left, role chips on the right. */
  commandRow: (first: boolean) =>
    ({
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "10px 16px",
      padding: "14px 18px",
      borderTop: first ? "none" : tokens.borderSubtle
    }) as const,
  commandText: {
    flex: 1,
    minWidth: 200,
    display: "flex",
    flexDirection: "column",
    gap: 4
  } as const,
  roleGroup: {
    flex: "none",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 6
  } as const,
  roleOption: (checked: boolean, disabled: boolean) =>
    ({
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 30,
      padding: "0 10px",
      borderRadius: tokens.radiusMd,
      border: checked
        ? "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 38%, transparent)"
        : tokens.border,
      background: checked
        ? "color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, var(--dsw-alias-bg-base))"
        : tokens.surfaceControl,
      fontSize: 12,
      fontWeight: checked ? 500 : 400,
      lineHeight: 1,
      color: checked ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-secondary)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.58 : 1,
      whiteSpace: "nowrap"
    }) as const,
  roleCheckbox: {
    width: 14,
    height: 14,
    margin: 0,
    accentColor: "var(--dsw-alias-state-business-primary)",
    cursor: "inherit",
    flex: "none"
  } as const,
  code: {
    display: "inline-flex",
    alignItems: "center",
    width: "fit-content",
    maxWidth: "100%",
    padding: "3px 8px",
    borderRadius: tokens.radiusSm,
    background: tokens.surfaceTile,
    color: "var(--dsw-alias-label-primary)",
    fontFamily: monoFont,
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 1.4,
    overflowWrap: "anywhere"
  } as const,
  /** Tool picker: card-framed searchable, scrollable checkbox lists. */
  toolsCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
    padding: "12px 18px",
    borderBottom: tokens.borderSubtle
  } as const,
  toolsGroupTitle: {
    margin: 0,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--dsw-alias-label-primary)"
  } as const,
  toolsCountBadge: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    padding: "0 9px",
    borderRadius: 999,
    background: tokens.surfaceTile,
    fontSize: 11.5,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  toolsFilter: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: "10px 18px",
    borderBottom: tokens.borderSubtle,
    background: "color-mix(in srgb, var(--dsw-alias-label-primary) 1.5%, transparent)"
  } as const,
  toolsSearchIcon: {
    position: "absolute",
    left: 29,
    display: "inline-flex",
    color: "var(--dsw-alias-label-tertiary)",
    pointerEvents: "none"
  } as const,
  toolsClearBtn: {
    position: "absolute",
    right: 24,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    height: 24,
    padding: 0,
    border: 0,
    borderRadius: tokens.radiusSm,
    background: "transparent",
    color: "var(--dsw-alias-label-tertiary)",
    cursor: "pointer"
  } as const,
  toolList: {
    display: "flex",
    flexDirection: "column",
    maxHeight: 360,
    overflowY: "auto"
  } as const,
  toolRow: (first: boolean, checked: boolean) =>
    ({
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      padding: "12px 18px",
      borderTop: first ? "none" : tokens.borderSubtle,
      background: checked
        ? "color-mix(in srgb, var(--dsw-alias-state-business-primary) 4.5%, transparent)"
        : "transparent",
      cursor: "pointer"
    }) as const,
  toolEmpty: {
    margin: 0,
    padding: "16px 18px",
    fontSize: 12.5,
    lineHeight: 1.55,
    color: "var(--dsw-alias-label-tertiary)"
  } as const
}
