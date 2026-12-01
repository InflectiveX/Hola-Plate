/** The tear line of an order ticket, with a notch cut into each edge. */
export function TicketDivider() {
  return (
    <div aria-hidden='true' className='relative flex h-5 items-center'>
      <span className='absolute -left-2.5 size-5 rounded-full border border-border bg-background [clip-path:inset(0_0_0_50%)]' />
      <span className='mx-5 w-full border-t-2 border-dashed border-border' />
      <span className='absolute -right-2.5 size-5 rounded-full border border-border bg-background [clip-path:inset(0_50%_0_0)]' />
    </div>
  )
}
