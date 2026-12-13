import { React } from "./runtime"
import { IconClose, IconSearch } from "./icons"
import { styles } from "./styles"

/** One tool the settings page lists by name. */
export interface ToolOption {
  readonly name: string
  readonly description: string
}

/** One plugin-grouped list of builtin tools for the settings page. */
export interface BuiltinToolGroupOption {
  readonly title: string | undefined
  readonly tools: readonly ToolOption[]
}

/**
 * The host's global tool catalog as checkboxes. Nothing checked means every
 * global tool is denied; the adapter's builtin memory tools are listed below
 * and stay available because the mask cannot hide scoped registrations.
 */
export function ToolsPanel(props: {
  t: any
  disabled: boolean
  selected: readonly string[]
  catalog: readonly ToolOption[] | undefined
  builtin: readonly ToolOption[] | undefined
  builtinPlugin: string | undefined
  builtinGroups?: readonly BuiltinToolGroupOption[]
  disabledBuiltin: readonly string[]
  failure: string | undefined
  onToggle: (name: string, on: boolean) => void
  onToggleBuiltin: (name: string, on: boolean) => void
}) {
  const {
    t,
    disabled,
    selected,
    catalog,
    builtin,
    builtinPlugin,
    builtinGroups,
    disabledBuiltin,
    failure,
    onToggle,
    onToggleBuiltin
  } = props
  const [filter, setFilter] = React.useState("")
  const needle = filter.trim().toLowerCase()
  const known = new Set((catalog ?? []).map((tool) => tool.name))
  // A saved name the host no longer registers must still be removable.
  const missing = selected.filter((name) => !known.has(name))
  const shown = (catalog ?? []).filter(
    (tool) =>
      needle === "" ||
      tool.name.toLowerCase().includes(needle) ||
      tool.description.toLowerCase().includes(needle)
  )
  const resolvedBuiltinGroups =
    builtinGroups !== undefined && builtinGroups.length > 0
      ? builtinGroups
      : (builtin ?? []).length > 0
        ? [{ title: builtinPlugin, tools: builtin ?? [] }]
        : []

  return (
    <div style={styles.tabPanel}>
      <p style={styles.tabHint}>{t("toolsNote")}</p>

      <div style={styles.sectionCard}>
        <div style={styles.toolsCardHeader}>
          <p style={styles.toolsGroupTitle}>{t("toolsGroupGlobal")}</p>
          <span style={styles.toolsCountBadge}>
            {selected.length === 0 ? t("toolsAll") : t("toolsCount", { count: selected.length })}
          </span>
        </div>

        {catalog !== undefined && catalog.length > 0 ? (
          <div style={styles.toolsFilter}>
            <span style={styles.toolsSearchIcon}>
              <IconSearch size={14} />
            </span>
            <input
              type="text"
              className="dsh-ob-input"
              style={{
                ...styles.input(false, disabled),
                paddingLeft: 34,
                paddingRight: filter === "" ? 12 : 34
              }}
              value={filter}
              placeholder={t("toolsFilter")}
              disabled={disabled}
              onChange={(event: any) => setFilter(event.target.value)}
            />
            {filter !== "" && !disabled ? (
              <button
                type="button"
                className="dsh-ob-icon-btn"
                style={styles.toolsClearBtn}
                aria-label={t("sessionClose")}
                onClick={() => setFilter("")}
              >
                <IconClose size={13} />
              </button>
            ) : null}
          </div>
        ) : null}

        {catalog === undefined && failure === undefined ? (
          <p style={styles.toolEmpty}>{t("toolsLoading")}</p>
        ) : null}
        {failure !== undefined ? (
          <p style={{ ...styles.toolEmpty, color: "var(--dsw-alias-label-error)" }}>
            {t("toolsFailed", { message: failure })}
          </p>
        ) : null}
        {catalog !== undefined && catalog.length === 0 && missing.length === 0 ? (
          <p style={styles.toolEmpty}>{t("toolsUnavailable")}</p>
        ) : null}

        <div className="dsh-ob-scroll" style={styles.toolList}>
          {shown.map((tool, index) => {
            const checked = selected.includes(tool.name)
            return (
              <label
                key={tool.name}
                className="dsh-ob-row-hover"
                style={styles.toolRow(index === 0, checked)}
                title={tool.description}
                aria-label={tool.name}
              >
                <input
                  type="checkbox"
                  style={{ ...styles.roleCheckbox, marginTop: 4 }}
                  checked={checked}
                  disabled={disabled}
                  onChange={(event: any) => onToggle(tool.name, event.target.checked)}
                />
                <span style={styles.commandText}>
                  <code style={styles.code}>{tool.name}</code>
                  <span style={styles.hint(false)}>{tool.description}</span>
                </span>
              </label>
            )
          })}
          {missing.map((name, index) => (
            <label
              key={name}
              className="dsh-ob-row-hover"
              style={styles.toolRow(shown.length === 0 && index === 0, true)}
              aria-label={name}
            >
              <input
                type="checkbox"
                style={{ ...styles.roleCheckbox, marginTop: 4 }}
                checked
                disabled={disabled}
                onChange={(event: any) => onToggle(name, event.target.checked)}
              />
              <span style={styles.commandText}>
                <code style={styles.code}>{name}</code>
                <span style={styles.hint(true)}>{t("toolsMissing")}</span>
              </span>
            </label>
          ))}
          {catalog !== undefined &&
          catalog.length > 0 &&
          shown.length === 0 &&
          missing.length === 0 ? (
            <p style={styles.toolEmpty}>{t("toolsNoMatch")}</p>
          ) : null}
        </div>
      </div>

      {resolvedBuiltinGroups.map((group, groupIndex) => {
        const enabledCount = group.tools.filter(
          (tool) => !disabledBuiltin.includes(tool.name)
        ).length
        return (
          <div key={`${group.title ?? ""}:${groupIndex}`} style={styles.sectionCard}>
            <div style={styles.toolsCardHeader}>
              <p style={styles.toolsGroupTitle}>{group.title ?? t("toolsGroupBuiltin")}</p>
              <span style={styles.toolsCountBadge}>
                {t("toolsBuiltinCount", { enabled: enabledCount, total: group.tools.length })}
              </span>
            </div>
            <div className="dsh-ob-scroll" style={styles.toolList}>
              {group.tools.map((tool, index) => {
                const checked = !disabledBuiltin.includes(tool.name)
                return (
                  <label
                    key={tool.name}
                    className="dsh-ob-row-hover"
                    style={styles.toolRow(index === 0, checked)}
                    title={tool.description}
                    aria-label={tool.name}
                  >
                    <input
                      type="checkbox"
                      style={{ ...styles.roleCheckbox, marginTop: 4 }}
                      checked={checked}
                      disabled={disabled}
                      onChange={(event: any) => onToggleBuiltin(tool.name, event.target.checked)}
                    />
                    <span style={styles.commandText}>
                      <code style={styles.code}>{tool.name}</code>
                      <span style={styles.hint(false)}>{tool.description}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
