/** Page count and the 1-based numbers of the first and last rows shown. */
export function getPageRange(page: number, pageSize: number, total: number) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const first = total === 0 ? 0 : Math.min((page - 1) * pageSize + 1, total)
  const last = Math.min(page * pageSize, total)

  return { pageCount, first, last }
}
