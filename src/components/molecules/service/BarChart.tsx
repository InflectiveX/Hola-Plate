interface BarChartProps {
  title: string
  points: readonly { label: string; value: number }[]
  format: (value: number) => string
}

/** One series, one colour. Each bar names its day and value on hover and to screen readers. */
export function BarChart({ title, points, format }: BarChartProps) {
  const peak = Math.max(...points.map(point => point.value), 0)

  return (
    <figure className='flex flex-col gap-3 rounded-3xl border border-border bg-card p-5'>
      <figcaption className='flex flex-wrap justify-between gap-2'>
        <span className='font-bold'>{title}</span>
        <span className='text-sm text-muted-foreground'>Highest day: {format(peak)}</span>
      </figcaption>
      <ul className='flex h-40 items-end gap-0.5 border-b border-border'>
        {points.map(point => (
          <li
            key={point.label}
            title={`${point.label}: ${format(point.value)}`}
            className='flex h-full flex-1 items-end'>
            <span className='sr-only'>
              {point.label}: {format(point.value)}
            </span>
            <span
              aria-hidden='true'
              style={{ height: `${peak ? (point.value / peak) * 100 : 0}%` }}
              className='block w-full rounded-t bg-primary'
            />
          </li>
        ))}
      </ul>
      <p className='flex justify-between text-xs text-muted-foreground'>
        <span>{points[0]?.label}</span>
        <span>{points.at(-1)?.label}</span>
      </p>
    </figure>
  )
}
