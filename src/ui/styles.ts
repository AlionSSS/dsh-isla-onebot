import { React } from "./runtime"

const STYLE_ELEMENT_ID = "dsh-isla-onebot-ui-styles"

const border = "1px solid var(--dsw-alias-border-l2)"

const SCOPED_CSS = `
.dsh-ob-scroll {
  scrollbar-width: thin;
}
.dsh-ob-tab {
  position: relative;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.dsh-ob-tab:hover {
  color: var(--dsw-alias-label-primary) !important;
  background: var(--dsw-alias-interactive-bg-hover) !important;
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
  opacity: 0.85;
}
.dsh-ob-input:hover:not(:disabled) {
  border-color: var(--dsw-alias-label-tertiary) !important;
}
.dsh-ob-input:focus {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
}
.dsh-ob-input[aria-invalid="true"]:focus {
  border-color: var(--dsw-alias-label-error) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-label-error) 18%, transparent);
}
.dsh-ob-control {
  transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}
.dsh-ob-control:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover) !important;
}
.dsh-ob-control:focus-visible {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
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
.dsh-ob-row-hover {
  transition: background-color 0.12s ease;
}
.dsh-ob-row-hover:hover {
  background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 55%, transparent);
}
.dsh-ob-card-hover {
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.dsh-ob-card-hover:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 45%, var(--dsw-alias-border-l2)) !important;
  background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 32%, var(--dsw-alias-bg-layer-2)) !important;
}
.dsh-ob-chip {
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.dsh-ob-chip:hover {
  border-color: var(--dsw-alias-label-tertiary) !important;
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
  gap: 10px 14px;
}
@media (max-width: 640px) {
  .dsh-ob-status-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 400px) {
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
  animation: dsh-ob-fade-in 0.16s ease-out;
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
    if (document.getElementById(STYLE_ELEMENT_ID) !== null) return
    const style = document.createElement("style")
    style.id = STYLE_ELEMENT_ID
    style.textContent = SCOPED_CSS
    document.head.appendChild(style)
  }, [])
}

/**
 * Unified control surface for compact inline controls (select triggers and
 * short inline text/number fields) so every control reads as one family.
 */
const controlFill = {
  boxSizing: "border-box",
  height: 34,
  border,
  borderRadius: "var(--dsw-radius-md)",
  background: "var(--dsw-alias-bg-base)",
  color: "var(--dsw-alias-label-primary)",
  font: "inherit",
  fontSize: 13,
  lineHeight: "20px"
} as const

export const monoFont = "var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)"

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
  /** Centred 960px column with pinned bottom dock support. */
  panelContent: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
    boxSizing: "border-box",
    maxWidth: 960,
    margin: "0 auto",
    padding: "24px 24px 36px"
  } as const,
  page: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 18,
    paddingBottom: 16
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
    gap: 12,
    minWidth: 0
  } as const,
  headingIcon: {
    flex: "none",
    width: 38,
    height: 38,
    borderRadius: 10,
    border,
    background: "var(--dsw-alias-bg-layer-2)",
    color: "var(--dsw-alias-state-business-primary)",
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
    letterSpacing: "-0.01em",
    color: "var(--dsw-alias-label-primary)"
  } as const,
  headingSub: {
    margin: 0,
    fontSize: 12,
    lineHeight: 1.4,
    color: "var(--dsw-alias-label-tertiary)"
  } as const,
  buttonContent: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6
  } as const,
  notice: (tone: "error" | "warn" | "muted" = "muted") =>
    ({
      margin: 0,
      padding: "11px 14px",
      border:
        tone === "error"
          ? "1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l2))"
          : tone === "warn"
            ? "1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 45%, var(--dsw-alias-border-l2))"
            : border,
      borderRadius: 10,
      fontSize: 12,
      lineHeight: 1.6,
      background:
        tone === "error"
          ? "color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-2))"
          : tone === "warn"
            ? "color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-2))"
            : "var(--dsw-alias-bg-layer-2)",
      color:
        tone === "error"
          ? "var(--dsw-alias-label-error)"
          : tone === "warn"
            ? "var(--dsw-alias-state-warn-label)"
            : "var(--dsw-alias-label-secondary)"
    }) as const,
  /** The group strip: icon-assisted tabs with active indicator bar. */
  tabBar: {
    display: "flex",
    alignItems: "stretch",
    gap: 4,
    paddingBottom: 6,
    borderBottom: border,
    overflowX: "auto",
    scrollbarWidth: "none"
  } as const,
  tab: (active: boolean) =>
    ({
      appearance: "none",
      flex: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 34,
      padding: "0 11px",
      border: 0,
      borderRadius: 8,
      background: active
        ? "color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent)"
        : "transparent",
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
    bottom: -7,
    height: 2,
    borderRadius: 999,
    background: "var(--dsw-alias-state-business-primary)"
  } as const,
  tabIcon: (active: boolean) =>
    ({
      display: "inline-flex",
      color: active ? "var(--dsw-alias-state-business-primary)" : "var(--dsw-alias-label-tertiary)"
    }) as const,
  tabBadge: (error: boolean) =>
    ({
      fontSize: 11,
      fontWeight: 600,
      fontVariantNumeric: "tabular-nums",
      lineHeight: "17px",
      minWidth: 17,
      padding: "0 5px",
      borderRadius: 999,
      textAlign: "center",
      background: error
        ? "var(--dsw-alias-state-error-primary)"
        : "color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent)",
      color: error ? "var(--dsw-alias-bg-base)" : "var(--dsw-alias-state-business-primary)"
    }) as const,
  /** The active group body: clean container holding grouped rows. */
  tabPanel: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  } as const,
  sectionCard: {
    display: "flex",
    flexDirection: "column",
    border,
    borderRadius: 12,
    background: "var(--dsw-alias-bg-layer-2)",
    overflow: "hidden"
  } as const,
  tabHint: {
    margin: 0,
    padding: "10px 14px",
    border,
    borderRadius: 10,
    background: "var(--dsw-alias-bg-layer-2)",
    fontSize: 12,
    lineHeight: 1.6,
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
    width: "min(100%, 468px)",
    display: "flex",
    flexDirection: "column",
    borderLeft: border,
    background: "var(--dsw-alias-bg-layer-1)",
    boxShadow: "-16px 0 44px rgba(0, 0, 0, 0.22)"
  } as const,
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 18px",
    borderBottom: border
  } as const,
  drawerTitle: {
    flex: 1,
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 15,
    fontWeight: 600,
    color: "var(--dsw-alias-label-primary)"
  } as const,
  drawerBody: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    padding: "12px 14px",
    gap: 10
  } as const,
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    padding: "15px 18px",
    borderTop: border
  } as const,
  fieldFirst: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    padding: "15px 18px"
  } as const,
  fieldSwitch: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "15px 18px",
    borderTop: border
  } as const,
  fieldSwitchFirst: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "15px 18px"
  } as const,
  rowInline: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "15px 18px",
    borderTop: border
  } as const,
  rowInlineFirst: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "15px 18px"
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
    gap: 6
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
    maxWidth: 280,
    padding: "0 12px",
    cursor: "pointer"
  } as const,
  controlInput: (width: number, invalid: boolean, disabled: boolean, mono = false) =>
    ({
      ...controlFill,
      width,
      padding: "0 12px",
      border: invalid ? "1px solid var(--dsw-alias-label-error)" : border,
      fontFamily: mono ? monoFont : "inherit",
      fontVariantNumeric: "tabular-nums",
      cursor: disabled ? "default" : "text",
      opacity: disabled ? 0.6 : 1
    }) as const,
  label: {
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.45,
    color: "var(--dsw-alias-label-primary)"
  } as const,
  hint: (invalid: boolean) =>
    ({
      margin: 0,
      fontSize: 12,
      lineHeight: 1.5,
      color: invalid ? "var(--dsw-alias-label-error)" : "var(--dsw-alias-label-tertiary)"
    }) as const,
  input: (invalid: boolean, disabled: boolean, mono = false) =>
    ({
      boxSizing: "border-box",
      width: "100%",
      minHeight: 36,
      border: `1px solid ${invalid ? "var(--dsw-alias-label-error)" : "var(--dsw-alias-border-l2)"}`,
      borderRadius: 8,
      background: "var(--dsw-alias-bg-base)",
      color: "var(--dsw-alias-label-primary)",
      font: "inherit",
      fontFamily: mono ? monoFont : "inherit",
      fontSize: mono ? 12.5 : 13,
      lineHeight: 1.55,
      padding: "8px 12px",
      resize: "vertical",
      opacity: disabled ? 0.6 : 1
    }) as const,
  secretField: {
    position: "relative",
    display: "flex",
    alignItems: "center"
  } as const,
  secretToggle: {
    position: "absolute",
    top: "50%",
    right: 5,
    transform: "translateY(-50%)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    padding: 0,
    border: 0,
    borderRadius: 6,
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
    padding: "14px 16px",
    border,
    borderRadius: 12,
    background: "var(--dsw-alias-bg-layer-2)"
  } as const,
  statusHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
    paddingBottom: 10,
    borderBottom: border
  } as const,
  statusPill: (color: string, active: boolean) =>
    ({
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      padding: "3px 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      lineHeight: "18px",
      color,
      background: active
        ? `color-mix(in srgb, ${color} 12%, transparent)`
        : "var(--dsw-alias-bg-module-platform)",
      border: `1px solid color-mix(in srgb, ${color} 26%, transparent)`
    }) as const,
  statusMetaRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap"
  } as const,
  statusTag: {
    display: "inline-flex",
    alignItems: "center",
    padding: "2px 8px",
    borderRadius: 6,
    border,
    background: "var(--dsw-alias-bg-base)",
    fontSize: 11,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  statusCell: {
    display: "flex",
    flexDirection: "column",
    gap: 3,
    minWidth: 0
  } as const,
  statusKey: {
    fontSize: 11,
    lineHeight: 1.35,
    color: "var(--dsw-alias-label-tertiary)"
  } as const,
  statusValue: {
    fontSize: 13,
    lineHeight: 1.45,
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
    bottom: 12,
    zIndex: 2,
    marginTop: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 8
  } as const,
  saveBar: (elevated: boolean) =>
    ({
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 14px",
      borderRadius: 12,
      border: elevated
        ? "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, var(--dsw-alias-border-l2))"
        : border,
      background: "var(--dsw-alias-bg-layer-1)",
      boxShadow: elevated ? "0 8px 24px rgba(0, 0, 0, 0.12)" : "0 2px 8px rgba(0, 0, 0, 0.04)"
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
    fontSize: 12,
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
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: "left",
    color: "var(--dsw-alias-label-error)",
    textDecoration: "underline",
    cursor: "pointer"
  } as const,
  confirm: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: "14px 16px",
    border: "1px solid var(--dsw-alias-state-warn-primary)",
    borderRadius: 12,
    background: "var(--dsw-alias-bg-layer-1)",
    boxShadow: "0 10px 28px rgba(0, 0, 0, 0.14)"
  } as const,
  confirmTitle: {
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--dsw-alias-state-warn-label)"
  } as const,
  confirmActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 8
  } as const,
  /** One read-only command entry: text on the left, role chips on the right. */
  commandRow: (first: boolean) =>
    ({
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "10px 16px",
      padding: "14px 18px",
      borderTop: first ? "none" : border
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
      padding: "5px 10px",
      borderRadius: 8,
      border: checked
        ? "1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 45%, transparent)"
        : border,
      background: checked
        ? "color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, var(--dsw-alias-bg-base))"
        : "var(--dsw-alias-bg-base)",
      fontSize: 12,
      fontWeight: checked ? 500 : 400,
      lineHeight: "18px",
      color: checked ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-secondary)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.6 : 1,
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
    padding: "2px 8px",
    borderRadius: 6,
    border,
    background: "var(--dsw-alias-bg-base)",
    color: "var(--dsw-alias-label-primary)",
    fontFamily: monoFont,
    fontSize: 12,
    fontWeight: 600,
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
    borderBottom: border
  } as const,
  toolsGroupTitle: {
    margin: 0,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--dsw-alias-label-primary)"
  } as const,
  toolsCountBadge: {
    fontSize: 11,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    padding: "2px 9px",
    borderRadius: 999,
    border,
    background: "var(--dsw-alias-bg-base)",
    color: "var(--dsw-alias-label-secondary)"
  } as const,
  toolsFilter: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: "10px 18px",
    borderBottom: border,
    background: "color-mix(in srgb, var(--dsw-alias-bg-base) 45%, var(--dsw-alias-bg-layer-2))"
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
    borderRadius: 6,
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
      padding: "11px 18px",
      borderTop: first ? "none" : border,
      background: checked
        ? "color-mix(in srgb, var(--dsw-alias-state-business-primary) 4%, transparent)"
        : "transparent",
      cursor: "pointer"
    }) as const,
  toolEmpty: {
    margin: 0,
    padding: "16px 18px",
    fontSize: 12,
    lineHeight: 1.5,
    color: "var(--dsw-alias-label-tertiary)"
  } as const
}
