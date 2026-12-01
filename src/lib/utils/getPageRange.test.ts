import { describe, expect, it } from 'vitest'

import { getPageRange } from '@/lib/utils/getPageRange'

describe('getPageRange', () => {
  it.each([
    { page: 1, pageSize: 20, total: 0, expected: { pageCount: 1, first: 0, last: 0 } },
    { page: 1, pageSize: 20, total: 45, expected: { pageCount: 3, first: 1, last: 20 } },
    { page: 3, pageSize: 20, total: 45, expected: { pageCount: 3, first: 41, last: 45 } },
    { page: 2, pageSize: 10, total: 20, expected: { pageCount: 2, first: 11, last: 20 } }
  ])('page $page of $total rows', ({ page, pageSize, total, expected }) => {
    expect(getPageRange(page, pageSize, total)).toEqual(expected)
  })
})
