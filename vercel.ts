// Vercel runs this at build time. API_URL is the backend address, set in the project's env settings.
// It has no VITE_ prefix, so it stays out of the browser bundle.
// eslint-disable-next-line no-restricted-properties -- build-time config, not app code
const apiUrl = process.env.API_URL?.replace(/\/+$/, '')
// Failing the build keeps the previous deployment live instead of shipping a site with no API.
if (!apiUrl) throw new Error('Set API_URL in the Vercel project environment variables')

export const config = {
  rewrites: [
    { source: '/api/:path*', destination: `${apiUrl}/:path*` },
    { source: '/(.*)', destination: '/index.html' }
  ],
  headers: [
    {
      source: '/(.*).usdz',
      headers: [{ key: 'Content-Type', value: 'model/vnd.usdz+zip' }]
    }
  ]
}
