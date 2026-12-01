import { MENU_FONTS, MENU_LAYOUTS } from '@hola/shared'

export const MENU_FONT_INFO = {
  modern: { label: 'Modern', heading: 'font-app font-extrabold tracking-tight' },
  classic: { label: 'Classic', heading: "font-['Playfair_Display',serif] font-bold" },
  bold: { label: 'Bold', heading: 'font-display tracking-wide uppercase' }
} as const

export const MENU_LAYOUT_INFO = {
  grid: { label: 'Grid', list: 'grid grid-cols-1 gap-3 sm:grid-cols-2' },
  list: { label: 'List', list: 'flex flex-col gap-2' },
  magazine: { label: 'Magazine', list: 'flex flex-col gap-4' }
} as const

export const FONT_OPTIONS = MENU_FONTS.map(value => ({
  value,
  label: MENU_FONT_INFO[value].label
}))

export const LAYOUT_OPTIONS = MENU_LAYOUTS.map(value => ({
  value,
  label: MENU_LAYOUT_INFO[value].label
}))
