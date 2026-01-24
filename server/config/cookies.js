const isProd = process.env.NODE_ENV === 'production'
export const authCookieName = 'token'
export const authCookieOpts = {
  httpOnly: true,
  sameSite: 'none',
  secure: isProd,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
}
