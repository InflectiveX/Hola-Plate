import { Navigate, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { DishDialog } from '@/components/organisms/publicMenu/DishDialog'
import { FavouriteButton } from '@/components/organisms/publicMenu/FavouriteButton'
import { PublicMenuView } from '@/components/organisms/publicMenu/PublicMenuView'
import { PageSkeleton } from '@/components/shared'
import { dishPath, menuPath } from '@/lib/publicMenu/paths'
import { publicMenuQuery } from '@/lib/publicMenu/publicMenuQueries'
import { useMenuEvents } from '@/lib/publicMenu/useMenuEvents'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export function PublicMenuContainer() {
  const { slug = '', itemSlug } = useParams<{ slug: string; itemSlug: string }>()
  const navigate = useNavigate()
  const { data, error, isPending } = useQuery(publicMenuQuery(slug))
  useMenuEvents(slug, itemSlug, Boolean(data?.menu?.isAvailable))

  if (isPending) return <PageSkeleton />
  // A changed address: printed QR codes land here and move on.
  if (data?.redirectTo) {
    const target = itemSlug ? dishPath(data.redirectTo, itemSlug) : menuPath(data.redirectTo)
    return <Navigate to={target} replace />
  }
  if (!data?.menu) {
    return (
      <div role='alert' className='flex min-h-dvh items-center justify-center px-6 text-center'>
        <p>{getErrorMessage(error)}</p>
      </div>
    )
  }

  const { menu } = data
  const dishes = menu.sections.flatMap(section => section.items)
  const dish = dishes.find(item => item.slug === itemSlug)

  return (
    <div className='flex min-h-dvh flex-col [&>div]:flex-1'>
      {itemSlug && !dish && menu.isAvailable && (
        <p role='status' className='bg-stone-900 px-4 py-3 text-center text-sm text-white'>
          That dish isn&apos;t available. Here is the rest of the menu.
        </p>
      )}
      <PublicMenuView menu={menu} onOpenDish={next => void navigate(dishPath(slug, next))} />
      {dish && (
        <DishDialog
          dish={dish}
          settings={menu.settings}
          onClose={() => void navigate(menuPath(slug))}>
          <FavouriteButton restaurantSlug={slug} itemSlug={dish.slug} />
        </DishDialog>
      )}
    </div>
  )
}
