import type { ContactRequestInput } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'

export async function createContactRequest(body: ContactRequestInput): Promise<void> {
  await apiClient('/public/contact', { method: 'POST', body, isPublic: true })
}
