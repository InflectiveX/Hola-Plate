/** Access token in memory only. The refresh token is an httpOnly cookie set by the API. */
let accessToken: string | null = null

export const tokenStore = {
  get: () => accessToken,
  set: (token: string | null) => {
    accessToken = token
  }
}
