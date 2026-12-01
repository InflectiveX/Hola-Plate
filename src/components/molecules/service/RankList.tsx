interface RankListProps {
  title: string
  rows: readonly { name: string; total: number }[]
}

export function RankList({ title, rows }: RankListProps) {
  return (
    <section className='flex flex-col gap-3 rounded-3xl border border-border bg-card p-5'>
      <h2 className='text-base! font-bold!'>{title}</h2>
      {rows.length === 0 && <p className='text-sm text-muted-foreground'>No data yet.</p>}
      <ol className='flex flex-col'>
        {rows.map(row => (
          <li
            key={row.name}
            className='flex justify-between gap-3 border-t border-dashed border-border py-2 text-sm'>
            <span className='min-w-0 truncate'>{row.name}</span>
            <span className='font-ticket'>{row.total}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
