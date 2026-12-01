import type { LucideIcon } from 'lucide-react'

export interface NavLinkItem {
  label: string
  path: string
  icon: LucideIcon
  /** Shown only to restaurants on the management plan. */
  needsTables?: boolean
}
