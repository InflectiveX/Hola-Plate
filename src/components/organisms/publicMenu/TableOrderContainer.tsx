import { useState } from 'react'
import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { ActionButton } from '@/components/atoms'
import { AddToOrder } from '@/components/organisms/publicMenu/AddToOrder'
import { DishDialog } from '@/components/organisms/publicMenu/DishDialog'
import { PublicMenuView } from '@/components/organisms/publicMenu/PublicMenuView'
import { TableVisitPanel } from '@/components/organisms/publicMenu/TableVisitPanel'
import { PageSkeleton } from '@/components/shared'
import { cartTotal } from '@/lib/ordering/cart'
import { useTableVisit } from '@/lib/ordering/useTableVisit'
import { publicMenuQuery } from '@/lib/publicMenu/publicMenuQueries'
import { useMenuEvents } from '@/lib/publicMenu/useMenuEvents'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export function TableOrderContainer() {
  const { slug = '', token = '' } = useParams<{ slug: string; token: string }>()
  const table = useTableVisit(token)
  const currentSlug = table.joined?.slug ?? slug
  const { data, error: menuError, isPending } = useQuery(publicMenuQuery(currentSlug))
  const [openSlug, setOpenSlug] = useState('')
  useMenuEvents(currentSlug, openSlug || undefined, Boolean(data?.menu?.isAvailable))

  if (table.error) {
    return (
      <div
        role='alert'
        className='flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center'>
        <p>{getErrorMessage(table.error)}</p>
        <ActionButton className='w-48' onClick={() => void table.startAgain()}>
          Try again
        </ActionButton>
      </div>
    )
  }
  if (isPending || !table.visit) return <PageSkeleton />
  if (!data?.menu) {
    return (
      <div role='alert' className='flex min-h-dvh items-center justify-center px-6 text-center'>
        <p>{getErrorMessage(menuError)}</p>
      </div>
    )
  }

  const { menu } = data
  const dish = menu.sections.flatMap(section => section.items).find(item => item.slug === openSlug)

  return (
    <div className='min-h-dvh bg-stone-100'>
      <p role='status' className='bg-stone-900 px-4 py-3 text-center text-sm text-white'>
        Ordering for table {table.visit.tableNumber}
      </p>
      {table.visit.isClosed ? (
        <div className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
          <p>This visit is paid and closed. Thank you.</p>
          <ActionButton className='w-48' onClick={() => void table.startAgain()}>
            Start a new visit
          </ActionButton>
        </div>
      ) : (
        <>
          <TableVisitPanel
            visit={table.visit}
            cart={table.cart}
            cartTotalCents={cartTotal(table.cart)}
            isSending={table.isSending}
            onSend={table.send}
            onRemove={table.removeLine}
            onCancel={table.cancel}
            onRequestBill={table.requestBill}
          />
          <PublicMenuView menu={menu} onOpenDish={setOpenSlug} />
        </>
      )}
      {dish && (
        <DishDialog dish={dish} settings={menu.settings} onClose={() => setOpenSlug('')}>
          <AddToOrder
            dish={dish}
            onAdd={line => {
              table.add(line)
              setOpenSlug('')
              window.scrollTo({ top: 0 })
            }}
          />
        </DishDialog>
      )}
    </div>
  )
}
