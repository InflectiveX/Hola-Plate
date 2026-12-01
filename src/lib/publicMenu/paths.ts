import { generatePath } from 'react-router'

import { ROUTES } from '@/lib/constants/routes'

export const menuPath = (slug: string) => generatePath(ROUTES.PUBLIC_MENU, { slug })

export const dishPath = (slug: string, itemSlug: string) =>
  generatePath(ROUTES.PUBLIC_DISH, { slug, itemSlug })

/** The address printed in a table's QR code. */
export const tableOrderUrl = (slug: string, token: string) =>
  `${window.location.origin}${generatePath(ROUTES.TABLE_ORDER, { slug, token })}?src=qr`
