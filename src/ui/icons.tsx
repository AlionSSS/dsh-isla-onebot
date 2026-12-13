import { React } from "./runtime"

interface IconProps {
  readonly size?: number
}

function Svg(props: { size?: number; children: any }) {
  const size = props.size ?? 15
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none", display: "block" }}
    >
      {props.children}
    </svg>
  )
}

export function IconPlug(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a6 6 0 0 1-12 0V8z" />
    </Svg>
  )
}

export function IconBot(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </Svg>
  )
}

export function IconWrench(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </Svg>
  )
}

export function IconChat(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </Svg>
  )
}

export function IconShield(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </Svg>
  )
}

export function IconSliders(props: IconProps) {
  return (
    <Svg size={props.size}>
      <line x1="4" x2="20" y1="21" y2="21" />
      <line x1="4" x2="20" y1="14" y2="14" />
      <line x1="4" x2="20" y1="7" y2="7" />
      <circle cx="8" cy="7" r="2" fill="var(--dsw-alias-bg-base)" />
      <circle cx="16" cy="14" r="2" fill="var(--dsw-alias-bg-base)" />
      <circle cx="10" cy="21" r="2" fill="var(--dsw-alias-bg-base)" />
    </Svg>
  )
}

export function IconTerminal(props: IconProps) {
  return (
    <Svg size={props.size}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </Svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <Svg size={props.size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </Svg>
  )
}

export function IconRefresh(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </Svg>
  )
}

export function IconClose(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Svg>
  )
}

export function IconAlert(props: IconProps) {
  return (
    <Svg size={props.size}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </Svg>
  )
}

export function IconCheck(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M20 6 9 17l-5-5" />
    </Svg>
  )
}

export function IconUsers(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  )
}

export function IconUser(props: IconProps) {
  return (
    <Svg size={props.size}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </Svg>
  )
}
