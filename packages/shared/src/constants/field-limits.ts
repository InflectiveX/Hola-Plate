/** Shared by client inputs (maxLength) and server validation. */
export const FIELD_LIMITS = {
  NAME: 50,
  DESCRIPTION: 150,
  EMAIL: 254,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 72,
  PHONE_MIN: 7,
  PHONE_MAX: 20
} as const
