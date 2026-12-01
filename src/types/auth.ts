import type { LucideIcon } from 'lucide-react'

export type PortalKey = 'customer' | 'staff' | 'admin'

export interface PortalContent {
  path: string
  label: string
  action: string
  summary: string
  icon: LucideIcon
  title: string
  subtitle: string
}

export interface ShowcaseSlide {
  image: string
  imageAlt: string
  headline: string
  caption: string
  cardTitle: string
  cardText: string
}
