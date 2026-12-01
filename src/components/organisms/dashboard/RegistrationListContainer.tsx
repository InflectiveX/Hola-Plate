import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { type RegistrationDto, RESTAURANT_STATUS } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { REGISTRATION_COLUMNS, RegistrationCard } from '@/components/molecules/dashboard'
import { RegistrationDetailsDialog } from '@/components/organisms/dashboard/RegistrationDetailsDialog'
import { RejectRegistrationDialog } from '@/components/organisms/dashboard/RejectRegistrationDialog'
import {
  CardGrid,
  DataTable,
  FilterPanel,
  Pagination,
  RowActionsMenu,
  ViewToggle
} from '@/components/shared'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'
import { REGISTRATION_FILTER_FIELDS } from '@/lib/restaurants/registrationFilterFields'
import { registrationListQuery } from '@/lib/restaurants/restaurantQueries'
import { useRegistrationFilters } from '@/lib/restaurants/useRegistrationFilters'
import { useRegistrationReview } from '@/lib/restaurants/useRegistrationReview'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { RowAction, ViewMode } from '@/types/table'

const VIEWS: readonly ViewMode[] = ['table', 'cards']
const EMPTY_MESSAGE = 'No registrations match these filters.'

const getRowId = (row: RegistrationDto) => row.id
const getRowLabel = (row: RegistrationDto) => row.name

export function RegistrationListContainer() {
  const { filters, values, activeCount, changeFilter, resetFilters, setPage, setPageSize } =
    useRegistrationFilters()
  const { data, error, isPending, refetch } = useQuery(registrationListQuery(filters))
  const { approve, reject, suspend, reactivate } = useRegistrationReview()
  const [view, setView] = useStoredChoice('holoplate:registrations-view', VIEWS)
  const [viewing, setViewing] = useState<RegistrationDto | null>(null)
  const [rejecting, setRejecting] = useState<RegistrationDto | null>(null)
  const [suspending, setSuspending] = useState<RegistrationDto | null>(null)
  const rows = data?.items ?? []

  const getRowActions = (row: RegistrationDto): RowAction[] => {
    const details = { label: 'View details', onSelect: () => setViewing(row) }
    if (row.status === RESTAURANT_STATUS.ACTIVE) {
      return [
        details,
        { label: 'Suspend', onSelect: () => setSuspending(row), isDestructive: true }
      ]
    }
    if (row.status === RESTAURANT_STATUS.SUSPENDED) {
      return [details, { label: 'Reactivate', onSelect: () => reactivate.mutate(row.id) }]
    }
    if (row.status !== RESTAURANT_STATUS.PENDING_APPROVAL) return [details]
    return [
      details,
      { label: 'Approve', onSelect: () => approve.mutate(row.id) },
      { label: 'Reject', onSelect: () => setRejecting(row), isDestructive: true }
    ]
  }

  const renderCard = (row: RegistrationDto) => (
    <RegistrationCard
      registration={row}
      menu={<RowActionsMenu label={`Actions for ${row.name}`} actions={getRowActions(row)} />}
    />
  )

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <FilterPanel
            fields={REGISTRATION_FILTER_FIELDS}
            values={values}
            activeCount={activeCount}
            onChange={changeFilter}
            onReset={resetFilters}
          />
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>
      {error && (
        <div role='alert' className='flex flex-wrap items-center gap-3'>
          <p className='text-destructive'>{getErrorMessage(error)}</p>
          <ActionButton variant='outline' className='w-40' onClick={() => void refetch()}>
            Try again
          </ActionButton>
        </div>
      )}
      {view === 'table' ? (
        <DataTable
          caption='Restaurant registrations'
          columns={REGISTRATION_COLUMNS}
          rows={rows}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          getRowActions={getRowActions}
          isLoading={isPending}
          emptyMessage={EMPTY_MESSAGE}
        />
      ) : (
        <CardGrid
          label='Restaurant registrations'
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
      {viewing && (
        <RegistrationDetailsDialog registration={viewing} onClose={() => setViewing(null)} />
      )}
      {rejecting && (
        <RejectRegistrationDialog
          registration={rejecting}
          verb='Reject'
          onSubmit={reason => reject.mutate({ id: rejecting.id, reason })}
          onClose={() => setRejecting(null)}
        />
      )}
      {suspending && (
        <RejectRegistrationDialog
          registration={suspending}
          verb='Suspend'
          onSubmit={reason => suspend.mutate({ id: suspending.id, reason })}
          onClose={() => setSuspending(null)}
        />
      )}
    </div>
  )
}
