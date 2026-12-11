import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { MENU_ITEM_STATUS, type MenuItemDto } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { QrImage } from '@/components/molecules/publicMenu'
import { QrDialog } from '@/components/organisms/qr/QrDialog'
import {
  CardGrid,
  DataTable,
  FilterPanel,
  Pagination,
  RowActionsMenu,
  ViewToggle
} from '@/components/shared'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'
import { getMenuFilterFields } from '@/lib/menu/menuFilterFields'
import { categoriesQuery, menuItemsQuery } from '@/lib/menu/menuQueries'
import { useMenuFilters } from '@/lib/menu/useMenuFilters'
import { dishPath, menuPath } from '@/lib/publicMenu/paths'
import { publicSettingsQuery } from '@/lib/publicMenu/publicMenuQueries'
import { downloadQr } from '@/lib/publicMenu/qr'
import type { QrTarget } from '@/types/menu'
import type { RowAction, TableColumn, ViewMode } from '@/types/table'

const VIEWS: readonly ViewMode[] = ['table', 'cards']
const EMPTY_MESSAGE = 'Publish a dish to get its QR code.'
const COLUMNS: readonly TableColumn<MenuItemDto>[] = [
  { id: 'dish', header: 'Dish', cell: row => <span className='font-bold'>{row.name}</span> },
  { id: 'category', header: 'Category', cell: row => row.categoryName },
  { id: 'address', header: 'Address', cell: row => `/items/${row.slug}` }
]

const getRowId = (row: MenuItemDto) => row.id
const getRowLabel = (row: MenuItemDto) => row.name

export function QrListContainer() {
  const { filters, values, activeCount, changeFilter, resetFilters, setPage, setPageSize } =
    useMenuFilters()
  const publishedOnly = { ...filters, status: MENU_ITEM_STATUS.PUBLISHED }
  const { data: settings } = useQuery(publicSettingsQuery)
  const { data: categories = [] } = useQuery(categoriesQuery)
  const { data, isPending } = useQuery(menuItemsQuery(publishedOnly))
  const [view, setView] = useStoredChoice('holoplate:qr-view', VIEWS)
  const [shown, setShown] = useState<QrTarget | null>(null)
  const rows = data?.items ?? []
  const fields = getMenuFilterFields(categories).filter(field => field.key !== 'status')

  if (!settings) {
    return (
      <div role='status' aria-label='Loading' className='h-64 animate-pulse rounded-3xl bg-muted' />
    )
  }

  const toUrl = (path: string) => `${window.location.origin}${path}?src=qr`
  const toTarget = (row: MenuItemDto): QrTarget => ({
    name: row.name,
    slug: row.slug,
    url: toUrl(dishPath(settings.slug, row.slug))
  })
  const menuTarget = {
    name: 'Whole menu',
    slug: settings.slug,
    url: toUrl(menuPath(settings.slug))
  }

  const getRowActions = (row: MenuItemDto): RowAction[] => {
    const target = toTarget(row)
    return [
      { label: 'Show QR code', onSelect: () => setShown(target) },
      { label: 'Download PNG', onSelect: () => void downloadQr(target.url, row.slug, 'png') },
      { label: 'Download SVG', onSelect: () => void downloadQr(target.url, row.slug, 'svg') },
      { label: 'Open dish page', onSelect: () => window.open(target.url, '_blank', 'noopener') }
    ]
  }

  const renderCard = (row: MenuItemDto) => (
    <article className='flex w-full flex-col items-center gap-3 rounded-3xl border border-border bg-card p-5 text-center'>
      <div className='flex w-full items-start justify-between gap-2'>
        <h2 className='min-w-0 text-base! font-extrabold! break-words'>{row.name}</h2>
        <RowActionsMenu label={`Actions for ${row.name}`} actions={getRowActions(row)} />
      </div>
      <QrImage url={toTarget(row).url} label={`QR code for ${row.name}`} />
      <p className='text-sm text-muted-foreground'>{row.categoryName}</p>
    </article>
  )

  return (
    <div className='flex flex-col gap-4'>
      <section className='flex flex-wrap items-center gap-5 rounded-3xl bg-ink p-5 text-ink-foreground'>
        <QrImage url={menuTarget.url} label='QR code for the whole menu' className='w-28' />
        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <h2 className='text-xl! font-extrabold!'>Your whole menu</h2>
          <p className='text-sm break-all text-ink-foreground/70'>{menuTarget.url}</p>
        </div>
        <ActionButton className='w-44' onClick={() => setShown(menuTarget)}>
          Get menu QR
        </ActionButton>
      </section>
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <FilterPanel
            fields={fields}
            values={values}
            activeCount={activeCount}
            onChange={changeFilter}
            onReset={resetFilters}
          />
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>
      {view === 'table' ? (
        <DataTable
          caption='Dish QR codes'
          columns={COLUMNS}
          rows={rows}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          getRowActions={getRowActions}
          isLoading={isPending}
          emptyMessage={EMPTY_MESSAGE}
        />
      ) : (
        <CardGrid
          label='Dish QR codes'
          rows={rows}
          getRowId={getRowId}
          renderCard={renderCard}
          isLoading={isPending}
          emptyMessage={EMPTY_MESSAGE}
        />
      )}
      <Pagination
        page={filters.page}
        pageSize={filters.pageSize}
        total={data?.total ?? 0}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
      {shown && (
        <QrDialog
          name={shown.name}
          slug={shown.slug}
          url={shown.url}
          onClose={() => setShown(null)}
        />
      )}
    </div>
  )
}
