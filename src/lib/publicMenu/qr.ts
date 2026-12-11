import { toDataURL, toString } from 'qrcode'

const PNG_SIZE = 1024
const OPTIONS = { margin: 2, errorCorrectionLevel: 'M' } as const

export const toQrPng = (url: string) => toDataURL(url, { ...OPTIONS, width: PNG_SIZE })

export async function toQrSvgUrl(url: string) {
  const svg = await toString(url, { ...OPTIONS, type: 'svg' })
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function downloadFile(href: string, fileName: string) {
  const link = document.createElement('a')
  link.href = href
  link.download = fileName
  link.click()
}

export type QrFormat = 'png' | 'svg'

export async function downloadQr(url: string, name: string, format: QrFormat) {
  const href = format === 'png' ? await toQrPng(url) : await toQrSvgUrl(url)
  downloadFile(href, `${name}-qr.${format}`)
}
