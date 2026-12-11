import { MENU_FONTS, MENU_LAYOUTS } from '@hola/shared'

export const MENU_FONT_INFO = {
  modern: { label: 'Modern', heading: 'font-app font-extrabold tracking-tight' },
  classic: { label: 'Classic', heading: "font-['Playfair_Display',serif] font-bold" },
  bold: { label: 'Bold', heading: 'font-display tracking-wide uppercase' }
} as const

export const MENU_LAYOUT_INFO = {
  grid: {
    label: 'Grid',
    list: 'grid grid-cols-1 gap-5 @xl:grid-cols-2 @4xl:grid-cols-3 @6xl:grid-cols-4',
    card: 'flex-col',
    image: 'aspect-4/3 w-full'
  },
  list: {
    label: 'List',
    list: 'grid grid-cols-1 gap-3 @4xl:grid-cols-2',
    card: 'flex-row',
    image: 'min-h-32 w-28 @xl:w-44'
  },
  magazine: {
    label: 'Magazine',
    list: 'grid grid-cols-1 gap-6 @3xl:grid-cols-2',
    card: 'flex-col',
    image: 'aspect-video w-full'
  }
} as const

export const FONT_OPTIONS = MENU_FONTS.map(value => ({
  value,
  label: MENU_FONT_INFO[value].label
}))

export const LAYOUT_OPTIONS = MENU_LAYOUTS.map(value => ({
  value,
  label: MENU_LAYOUT_INFO[value].label
}))
