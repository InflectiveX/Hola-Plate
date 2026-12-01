import { describe, expect, it } from 'vitest'

import { type DiningTableDto, TABLE_STATUS } from '@hola/shared'

import { filterTables } from '@/lib/ordering/filterTables'

const table = (number: number, area: string, status: DiningTableDto['status']): DiningTableDto => ({
  id: String(number),
  number,
  seats: 4,
  area,
  status,
  qrToken: 'token',
  billRequestedAt: null,
  openTotalCents: 0
})

const TABLES = [
  table(1, 'Terrace', TABLE_STATUS.AVAILABLE),
  table(2, 'Hall', TABLE_STATUS.OCCUPIED),
  table(3, 'Terrace', TABLE_STATUS.OCCUPIED)
]
const ALL = { search: '', status: '' as const, page: 1, pageSize: 10 }

describe('filterTables', () => {
  it('matches the area and status together', () => {
    const result = filterTables(TABLES, { ...ALL, search: 'terr', status: TABLE_STATUS.OCCUPIED })

    expect(result.rows.map(row => row.number)).toEqual([3])
  })

  it('pages the matches and reports the full count', () => {
    const result = filterTables(TABLES, { ...ALL, page: 2, pageSize: 2 })

    expect(result.rows.map(row => row.number)).toEqual([3])
    expect(result.total).toBe(3)
  })
})
