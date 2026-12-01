import { useNavigate } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { StatusPill, TicketCard } from '@/components/molecules/dashboard'
import { CardGrid, RowActionsMenu } from '@/components/shared'
import { favouritesQuery, useSetFavourite, visitsQuery } from '@/lib/insights/insightQueries'
import { dishPath, menuPath } from '@/lib/publicMenu/paths'
import { formatDate } from '@/lib/utils/formatDate'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getInitials } from '@/lib/utils/getInitials'

export function AccountContainer() {
  const navigate = useNavigate()
  const visits = useQuery(visitsQuery)
  const favourites = useQuery(favouritesQuery)
  const setFavourite = useSetFavourite()

  return (
    <div className='flex flex-col gap-8'>
      <section className='flex flex-col gap-4'>
        <h2 className='text-xl! font-extrabold!'>Past visits</h2>
        <CardGrid
          label='Past visits'
          rows={visits.data ?? []}
          getRowId={visit => visit.id}
          isLoading={visits.isPending}
          emptyMessage='Visits appear here after you order at a table while signed in and pay.'
          renderCard={visit => (
            <TicketCard
              plate={getInitials(visit.restaurantName)}
              title={visit.restaurantName}
              subtitle={formatDate(visit.date)}
              badge={<StatusPill label='Visited' className='bg-success/15 text-success' />}
              menu={
                <RowActionsMenu
                  label={`Actions for ${visit.restaurantName}`}
                  actions={[
                    { label: 'Open menu', onSelect: () => void navigate(menuPath(visit.slug)) }
                  ]}
                />
              }
              tint='from-success/20'
              footer={[{ label: 'Table bill', value: formatPrice(visit.totalCents) }]}>
              <ul>
                {visit.dishes.map(dish => (
                  <li key={dish}>{dish}</li>
                ))}
              </ul>
            </TicketCard>
          )}
        />
      </section>
      <section className='flex flex-col gap-4'>
        <h2 className='text-xl! font-extrabold!'>Favourite dishes</h2>
        <CardGrid
          label='Favourite dishes'
          rows={favourites.data ?? []}
          getRowId={dish => `${dish.restaurantSlug}/${dish.itemSlug}`}
          isLoading={favourites.isPending}
          emptyMessage='Save a dish from a restaurant menu to find it here.'
          renderCard={dish => (
            <TicketCard
              plate={getInitials(dish.name)}
              title={dish.name}
              subtitle={dish.restaurantName}
              badge={<StatusPill label='Favourite' className='bg-accent/15 text-foreground' />}
              menu={
                <RowActionsMenu
                  label={`Actions for ${dish.name}`}
                  actions={[
                    {
                      label: 'Open dish',
                      onSelect: () => void navigate(dishPath(dish.restaurantSlug, dish.itemSlug))
                    },
                    {
                      label: 'Remove',
                      isDestructive: true,
                      onSelect: () => setFavourite.mutate({ ...dish, isSaved: false })
                    }
                  ]}
                />
              }
              tint='from-accent/25'
              footer={[{ label: 'Price', value: formatPrice(dish.priceCents) }]}
            />
          )}
        />
      </section>
    </div>
  )
}
