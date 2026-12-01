export function PageSkeleton() {
  return (
    <div role='status' aria-label='Loading page' className='grid min-h-dvh lg:grid-cols-2'>
      <div className='hidden animate-pulse bg-ink lg:block' />
      <div className='flex items-center justify-center px-6'>
        <div className='flex w-full max-w-md animate-pulse flex-col gap-4'>
          <div className='h-10 w-2/3 rounded-lg bg-muted' />
          <div className='h-12 rounded-xl bg-muted' />
          <div className='h-12 rounded-xl bg-muted' />
          <div className='h-12 rounded-xl bg-muted' />
        </div>
      </div>
    </div>
  )
}
