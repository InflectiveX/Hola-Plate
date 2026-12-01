import { FIELD_LIMITS } from '@hola/shared'

const LONG_PASSWORD = 12

const CHECKS: readonly ((password: string) => boolean)[] = [
  password => password.length >= FIELD_LIMITS.PASSWORD_MIN,
  password => password.length >= LONG_PASSWORD,
  password => /[a-z]/.test(password) && /[A-Z]/.test(password),
  password => /\d/.test(password) || /[^A-Za-z0-9]/.test(password)
]

/** 0 to 4. A hint for the user only; the schema decides what is accepted. */
export function getPasswordStrength(password: string): number {
  return CHECKS.filter(check => check(password)).length
}
