import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { SelectInput } from '@/components/atoms'
import { BarChart, RankList, StatTile } from '@/components/molecules/service'
import { analyticsQuery } from '@/lib/insights/insightQueries'
import { formatDate } from '@/lib/utils/formatDate'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const RANGES = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' }
]

export function AnalyticsContainer() {
  const [days, setDays] = useState('30')
  const { data, error } = useQuery(analyticsQuery(Number(days)))

  if (error) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }

  return (
    <div className='flex flex-col gap-4'>
      <label htmlFor='analytics-range' className='sr-only'>
        Date range
      </label>
      <SelectInput
        id='analytics-range'
        value={days}
        options={RANGES}
        onChange={setDays}
        className='w-48 self-end'
      />
      {!data && (
        <div
          role='status'
          aria-label='Loading'
          className='h-64 animate-pulse rounded-3xl bg-muted'
        />
      )}
      {data && (
        <>
          <div className='grid gap-4 sm:grid-cols-3'>
            <StatTile label='Menu views' value={String(data.menuViews)} />
            <StatTile label='QR scans' value={String(data.qrScans)} />
            <StatTile label='Dish views' value={String(data.dishViews)} />
            {data.sales && (
              <>
                <StatTile label='Revenue' value={formatPrice(data.sales.revenueCents)} />
                <StatTile label='Paid visits' value={String(data.sales.visits)} />
                <StatTile
                  label='Average bill'
                  value={formatPrice(
                    data.sales.visits ? Math.round(data.sales.revenueCents / data.sales.visits) : 0
                  )}
                />
              </>
            )}
          </div>
          <BarChart
            title='Menu views and QR scans per day'
            points={data.days.map(day => ({
              label: formatDate(day.day),
              value: day.menuViews + day.qrScans
            }))}
            format={String}
          />
          {data.sales && (
            <BarChart
              title='Revenue per day'
              points={data.days.map(day => ({
                label: formatDate(day.day),
                value: day.revenueCents
              }))}
              format={formatPrice}
            />
          )}
          <div className='grid gap-4 lg:grid-cols-2'>
            <RankList title='Most viewed dishes' rows={data.topDishes} />
            {data.sales && <RankList title='Best sellers' rows={data.sales.bestSellers} />}
          </div>
        </>
      )}
    </div>
  )
}
