import { useQuery } from '@tanstack/react-query'

import { PublicSettingsForm } from '@/components/organisms/publicMenu/PublicSettingsForm'
import { publicSettingsQuery } from '@/lib/publicMenu/publicMenuQueries'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export function PublicSettingsContainer() {
  const { data, error } = useQuery(publicSettingsQuery)

  if (error) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }
  if (!data) {
    return (
      <div role='status' aria-label='Loading' className='h-96 animate-pulse rounded-3xl bg-muted' />
    )
  }

  return <PublicSettingsForm settings={data} />
}
