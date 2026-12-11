const TICKET_LENGTH = 6

/** A short reference taken from the end of the record's id. */
export function getTicketNumber(id: string): string {
  return id.slice(-TICKET_LENGTH).toUpperCase()
}
