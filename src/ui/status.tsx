import { React } from "./runtime"
import { optionKey } from "../config/field-schema"
import { IconAlert } from "./icons"
import { monoFont, styles } from "./styles"
import type { Translate } from "./fields"
import type { StatusView } from "./controller"

/** What the strip shows: still loading, a snapshot, or why the last poll failed. */
export interface StatusState {
  readonly phase: "loading" | "ready" | "failed"
  readonly value?: StatusView
  readonly message?: string
}

const stateColor: Readonly<Record<string, string>> = {
  open: "var(--dsw-alias-state-success-primary)",
  connecting: "var(--dsw-alias-state-warn-primary)",
  reconnecting: "var(--dsw-alias-state-warn-primary)",
  idle: "var(--dsw-alias-state-business-primary)",
  closed: "var(--dsw-alias-state-error-primary)"
}

/** Compact duration for "connected for" copy. */
function duration(ms: number): string {
  const seconds = Math.max(0, Math.round(ms / 1000))
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ${seconds % 60}s`
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}

/** A read-only telemetry cell in the status card. */
function Cell(props: { label: string; value: any; mono?: boolean }) {
  return (
    <span className="dsh-ob-tile" style={styles.statusCell}>
      <span style={styles.statusKey}>{props.label}</span>
      <span
        style={
          props.mono
            ? { ...styles.statusValue, fontFamily: monoFont, fontSize: 13 }
            : styles.statusValue
        }
      >
        {props.value}
      </span>
    </span>
  )
}

/** The always-visible live status card above the settings tabs. */
export function StatusStrip(props: { state: StatusState; t: Translate }) {
  const { t } = props
  const view = props.state.value
  if (props.state.phase === "failed") {
    return (
      <div style={styles.statusCard}>
        <div style={styles.statusHeader}>
          <span style={styles.statusPill("var(--dsw-alias-state-error-primary)", true)}>
            <span style={styles.dot("var(--dsw-alias-state-error-primary)")} />
            {t("statusTitle")}: {t("unknown")}
          </span>
        </div>
        <div style={{ ...styles.notice("error"), display: "flex", alignItems: "center", gap: 8 }}>
          <IconAlert size={15} />
          <span>{props.state.message}</span>
        </div>
      </div>
    )
  }
  if (view === undefined) {
    return (
      <div style={styles.statusCard}>
        <div style={styles.statusHeader}>
          <span style={styles.statusPill("var(--dsw-alias-label-tertiary)", false)}>
            <span style={styles.dot("var(--dsw-alias-label-tertiary)")} />
            {t("loading")}
          </span>
        </div>
        <div className="dsh-ob-status-grid">
          <Cell label={t("statusSelfId")} value={t("unknown")} />
          <Cell label={t("statusSessions")} value={t("unknown")} />
          <Cell label={t("statusContext")} value={t("unknown")} />
        </div>
      </div>
    )
  }
  const color = stateColor[view.state] ?? "var(--dsw-alias-label-tertiary)"
  const pulsing =
    view.state === "open" || view.state === "connecting" || view.state === "reconnecting"
  const stateLabel = t(`state${view.state.charAt(0).toUpperCase()}${view.state.slice(1)}`)
  return (
    <div style={styles.statusCard}>
      <div style={styles.statusHeader}>
        <span style={styles.statusPill(color, view.state !== "closed")}>
          <span className={pulsing ? "dsh-ob-pulse" : undefined} style={styles.dot(color)} />
          <span>{stateLabel}</span>
          {view.connectedAt === undefined ? null : (
            <span style={{ opacity: 0.78, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
              · {duration(Date.now() - view.connectedAt)}
            </span>
          )}
        </span>
        <span style={styles.statusMetaRow}>
          <span style={styles.statusTag}>{t(optionKey(view.transport))}</span>
          <span style={{ ...styles.statusTag, fontFamily: monoFont }}>v{view.version}</span>
        </span>
      </div>
      <div className="dsh-ob-status-grid">
        <Cell label={t("statusSelfId")} value={view.selfId ?? t("unknown")} mono />
        <Cell label={t("statusSessions")} value={String(view.sessions)} />
        <Cell
          label={t("statusContext")}
          value={t("contextValue", {
            groups: view.groupContextGroups,
            messages: view.groupContextMessages
          })}
        />
      </div>
      {view.lastError === null ? null : (
        <div
          style={{ ...styles.notice("error"), display: "flex", alignItems: "flex-start", gap: 8 }}
        >
          <span style={{ display: "inline-flex", marginTop: 2 }}>
            <IconAlert size={15} />
          </span>
          <span>
            {t("statusError")}: {view.lastError.message} ·{" "}
            {new Date(view.lastError.at).toLocaleTimeString()}
          </span>
        </div>
      )}
    </div>
  )
}
