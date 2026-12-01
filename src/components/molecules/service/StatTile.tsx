interface StatTileProps {
  label: string
  value: string
}

export function StatTile({ label, value }: StatTileProps) {
  return (
    <div className='flex flex-col gap-1 rounded-3xl border border-border bg-card p-5'>
      <span className='text-xs font-semibold tracking-wider text-muted-foreground uppercase'>
        {label}
      </span>
      <span className='text-3xl font-extrabold tracking-tight'>{value}</span>
    </div>
  )
}
