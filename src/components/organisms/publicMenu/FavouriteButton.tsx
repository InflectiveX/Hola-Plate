import { useQuery } from '@tanstack/react-query'
import { Heart } from 'lucide-react'

import { ROLES } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { TextLink } from '@/components/atoms'
import { useSession } from '@/lib/auth/sessionQuery'
import { ROUTES } from '@/lib/constants/routes'
import { favouritesQuery, useSetFavourite } from '@/lib/insights/insightQueries'

interface FavouriteButtonProps {
  restaurantSlug: string
  itemSlug: string
}

export function FavouriteButton({ restaurantSlug, itemSlug }: FavouriteButtonProps) {
  const { data: user } = useSession()
  const isDiner = user?.role === ROLES.CUSTOMER
  const { data: favourites = [] } = useQuery({ ...favouritesQuery, enabled: isDiner })
  const setFavourite = useSetFavourite()
  const isSaved = favourites.some(
    dish => dish.restaurantSlug === restaurantSlug && dish.itemSlug === itemSlug
  )

  if (!user) {
    return <TextLink to={ROUTES.CUSTOMER_LOGIN}>Sign in to save favourites</TextLink>
  }
  if (!isDiner) return null

  return (
    <button
      type='button'
      aria-pressed={isSaved}
      onClick={() => setFavourite.mutate({ restaurantSlug, itemSlug, isSaved: !isSaved })}
      className='flex w-fit cursor-pointer items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm! outline-none focus-visible:ring-4 focus-visible:ring-(--brand)/40'>
      <Heart
        aria-hidden='true'
        className={cn('size-4', isSaved && 'fill-(--brand) text-(--brand)')}
      />
      {isSaved ? 'Saved' : 'Save to favourites'}
    </button>
  )
}
