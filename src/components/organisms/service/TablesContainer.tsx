import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'

import { type DiningTableDto, TABLE_STATUS } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { StatusPill, TicketCard } from '@/components/molecules/dashboard'
import { QrDialog } from '@/components/organisms/qr'
import { BillDialog } from '@/components/organisms/service/BillDialog'
import { TableConfirmDialog } from '@/components/organisms/service/TableConfirmDialog'
import { TableFormDialog } from '@/components/organisms/service/TableFormDialog'
import { ListScreen } from '@/components/shared'
import { useSession } from '@/lib/auth/sessionQuery'
import { TABLE_ROLES, TABLE_STATUS_INFO } from '@/lib/constants/ordering'
import { filterTables } from '@/lib/ordering/filterTables'
import { tablesQuery } from '@/lib/ordering/orderingQueries'
import { TABLE_COLUMNS, TABLE_FILTER_FIELDS } from '@/lib/ordering/tableColumns'
import { useTableFilters } from '@/lib/ordering/useListFilters'
import { useTableActions } from '@/lib/ordering/useTableActions'
import { tableOrderUrl } from '@/lib/publicMenu/paths'
import { publicSettingsQuery } from '@/lib/publicMenu/publicMenuQueries'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { TableDialog } from '@/types/ordering'

const getRowId = (table: DiningTableDto) => table.id
const getRowLabel = (table: DiningTableDto) => `table ${table.number}`

export function TablesContainer() {
  const controls = useTableFilters()
  const { data: user } = useSession()
  const { data: tables = [], error, isPending } = useQuery(tablesQuery)
  const canManage = Boolean(user && TABLE_ROLES.manage.includes(user.role))
  const { data: settings } = useQuery({ ...publicSettingsQuery, enabled: canManage })
  const [dialog, setDialog] = useState<TableDialog | null>(null)
  const getRowActions = useTableActions(user?.role, setDialog)
  const { rows, total } = filterTables(tables, controls.filters)
  const close = () => setDialog(null)

  const renderCard = (table: DiningTableDto, menu: React.ReactNode) => {
    const status = TABLE_STATUS_INFO[table.status]
    return (
      <TicketCard
        plate={String(table.number)}
        title={`Table ${table.number}`}
        subtitle={table.area || 'No area'}
        badge={<StatusPill label={status.label} className={status.badge} />}
        menu={menu}
        tint={status.tint}
        footer={[
          { label: 'Seats', value: String(table.seats) },
          {
            label: 'Open bill',
            value: table.status === TABLE_STATUS.OCCUPIED ? formatPrice(table.openTotalCents) : '—'
          }
        ]}>
        {table.billRequestedAt && <p className='font-semibold text-destructive'>Bill requested</p>}
      </TicketCard>
    )
  }

  if (error && tables.length === 0) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }

  return (
    <div className='flex flex-col gap-4'>
      {canManage && (
        <div className='flex justify-end'>
          <ActionButton className='w-44' onClick={() => setDialog({ kind: 'add' })}>
            <span className='flex items-center gap-2'>
              <Plus aria-hidden='true' className='size-4' />
              Add table
            </span>
          </ActionButton>
        </div>
      )}
      <ListScreen
        label='Tables'
        controls={controls}
        fields={TABLE_FILTER_FIELDS}
        columns={TABLE_COLUMNS}
        rows={rows}
        total={total}
        getRowId={getRowId}
        getRowLabel={getRowLabel}
        getRowActions={getRowActions}
        renderCard={renderCard}
        isLoading={isPending}
        emptyMessage='No tables here yet.'
      />
      {dialog?.kind === 'add' && <TableFormDialog onClose={close} />}
      {dialog?.kind === 'edit' && <TableFormDialog table={dialog.table} onClose={close} />}
      {dialog?.kind === 'bill' && user && (
        <BillDialog
          tableId={dialog.table.id}
          canPay={TABLE_ROLES.pay.includes(user.role)}
          canDiscount={TABLE_ROLES.discount.includes(user.role)}
          onClose={close}
        />
      )}
      {(dialog?.kind === 'delete' || dialog?.kind === 'new-code') && (
        <TableConfirmDialog kind={dialog.kind} table={dialog.table} onClose={close} />
      )}
      {dialog?.kind === 'code' && settings && (
        <QrDialog
          name={`Table ${dialog.table.number}`}
          slug={`table-${dialog.table.number}`}
          url={tableOrderUrl(settings.slug, dialog.table.qrToken)}
          onClose={close}
        />
      )}
    </div>
  )
}
