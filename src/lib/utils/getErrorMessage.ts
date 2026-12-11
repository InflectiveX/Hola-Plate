import { ApiError } from '@/lib/http/ApiError'

const FALLBACK_MESSAGE = 'Something went wrong. Please try again.'

export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : FALLBACK_MESSAGE
}
