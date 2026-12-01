interface DetailListProps {
  items: readonly { label: string; value: string }[]
}

export function DetailList({ items }: DetailListProps) {
  return (
    <div className='@container'>
      <dl className='grid gap-x-6 gap-y-3 @sm:grid-cols-2 @2xl:grid-cols-3'>
        {items.map(item => (
          <div key={item.label} className='flex min-w-0 flex-col'>
            <dt className='text-xs font-semibold tracking-wider text-muted-foreground uppercase'>
              {item.label}
            </dt>
            <dd className='break-words text-foreground'>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
