import { useQuery } from '@tanstack/react-query'

import { cn } from '@/app/components/ui/utils'
import { STALE_TIME } from '@/lib/constants/query'
import { qrKeys } from '@/lib/http/queryKeys'
import { toQrSvgUrl } from '@/lib/publicMenu/qr'

interface QrImageProps {
  url: string
  label: string
  className?: string
}

export function QrImage({ url, label, className }: QrImageProps) {
  const { data } = useQuery({
    queryKey: qrKeys.image(url),
    queryFn: () => toQrSvgUrl(url),
    staleTime: STALE_TIME.STABLE
  })
  const size = cn('aspect-square w-40 rounded-xl bg-white p-1', className)

  if (!data) return <div aria-hidden='true' className={cn(size, 'animate-pulse bg-muted')} />

  return <img src={data} alt={label} width={160} height={160} className={size} />
}
