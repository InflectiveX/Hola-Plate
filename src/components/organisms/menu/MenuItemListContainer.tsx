import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Plus, Tags } from 'lucide-react'

import type { MenuItemDto } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { MENU_ITEM_COLUMNS, MenuItemCard } from '@/components/molecules/menu'
import { CategoryDialog } from '@/components/organisms/menu/CategoryDialog'
import { DishModelDialog } from '@/components/organisms/menu/DishModelDialog'
import { MenuItemFormDialog } from '@/components/organisms/menu/MenuItemFormDialog'
import {
  CardGrid,
  DataTable,
  FilterPanel,
  Pagination,
  RowActionsMenu,
  ViewToggle
} from '@/components/shared'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'
import { getItemActions } from '@/lib/menu/getItemActions'
import { getMenuFilterFields } from '@/lib/menu/menuFilterFields'
import { categoriesQuery, menuAccessQuery, menuItemsQuery } from '@/lib/menu/menuQueries'
import { useMenuFilters } from '@/lib/menu/useMenuFilters'
import { useMenuItemMutations } from '@/lib/menu/useMenuItemMutations'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { ViewMode } from '@/types/table'

const VIEWS: readonly ViewMode[] = ['table', 'cards']
const EMPTY_MESSAGE = 'No dishes here yet.'

const getRowId = (item: MenuItemDto) => item.id
const getRowLabel = (item: MenuItemDto) => item.name

export function MenuItemListContainer() {
  const { filters, values, activeCount, changeFilter, resetFilters, setPage, setPageSize } =
    useMenuFilters()
  const { data: access } = useQuery(menuAccessQuery)
  const { data: categories = [] } = useQuery(categoriesQuery)
  const { data, error, isPending, refetch } = useQuery(menuItemsQuery(filters))
  const { setStatus, setAvailability } = useMenuItemMutations()
  const [view, setView] = useStoredChoice('holoplate:menu-view', VIEWS)
  // null: closed. 'new': adding. A dish: editing it.
  const [editing, setEditing] = useState<MenuItemDto | 'new' | null>(null)
  const [isManagingCategories, setIsManagingCategories] = useState(false)
  const [modelling, setModelling] = useState<MenuItemDto | null>(null)
  const rows = data?.items ?? []

  const getRowActions = (item: MenuItemDto) =>
    getItemActions(item, access, {
      onEdit: setEditing,
      onModel: setModelling,
      onStatus: (target, status) => setStatus.mutate({ id: target.id, status }),
      onAvailability: (target, isAvailable) =>
        setAvailability.mutate({ id: target.id, isAvailable })
    })

  const renderCard = (item: MenuItemDto) => (
    <MenuItemCard
      item={item}
      menu={<RowActionsMenu label={`Actions for ${item.name}`} actions={getRowActions(item)} />}
    />
  )

  if (error && !data) {
    return (
      <div role='alert' className='flex flex-wrap items-center gap-3'>
        <p className='text-destructive'>{getErrorMessage(error)}</p>
        <ActionButton variant='outline' className='w-40' onClick={() => void refetch()}>
          Try again
        </ActionButton>
      </div>
    )
  }

  return (
    <div className='flex flex-col gap-4'>
      {access?.canWrite && (
        <div className='flex flex-wrap justify-end gap-3'>
          <ActionButton
            variant='outline'
            className='w-44'
            onClick={() => setIsManagingCategories(true)}>
            <span className='flex items-center gap-2'>
              <Tags aria-hidden='true' className='size-4' />
              Categories
            </span>
          </ActionButton>
          <ActionButton className='w-44' onClick={() => setEditing('new')}>
            <span className='flex items-center gap-2'>
              <Plus aria-hidden='true' className='size-4' />
              Add dish
            </span>
          </ActionButton>
        </div>
      )}
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <FilterPanel
            fields={getMenuFilterFields(categories)}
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
          caption='Dishes'
          columns={MENU_ITEM_COLUMNS}
          rows={rows}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          getRowActions={getRowActions}
          isLoading={isPending}
          emptyMessage={EMPTY_MESSAGE}
        />
      ) : (
        <CardGrid
          label='Dishes'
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
      {editing && (
        <MenuItemFormDialog
          item={editing === 'new' ? undefined : editing}
          categories={categories}
          onClose={() => setEditing(null)}
        />
      )}
      {modelling && <DishModelDialog item={modelling} onClose={() => setModelling(null)} />}
      {isManagingCategories && (
        <CategoryDialog categories={categories} onClose={() => setIsManagingCategories(false)} />
      )}
    </div>
  )
}
