import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// iOS Quick Look only unlocks its AR tab when the .usdz is served as
// model/vnd.usdz+zip. Vite has no MIME entry for .usdz and sends an empty
// Content-Type, which makes Quick Look fall back to Object-only mode.
function usdzMimeType() {
  return {
    name: 'usdz-mime-type',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && decodeURIComponent(req.url.split('?')[0]).endsWith('.usdz')) {
          res.setHeader('Content-Type', 'model/vnd.usdz+zip')
        }
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && decodeURIComponent(req.url.split('?')[0]).endsWith('.usdz')) {
          res.setHeader('Content-Type', 'model/vnd.usdz+zip')
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    usdzMimeType(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'logo.svg', 'apple-touch-icon.png', 'manifest.webmanifest'],
      // public/manifest.webmanifest has no start_url, so the installed app opens the page it was
      // installed from (a restaurant's menu, the staff login). The plugin always writes one.
      manifest: false,
      workbox: {
        // API calls and AR files opened as pages must reach the server, not get index.html.
        navigateFallbackDenylist: [/^\/api\//, /\.(glb|usdz)(\?|$)/i],
        // Dish models are large, and ?v= changes with the file, so a cached copy is never stale.
        runtimeCaching: [
          {
            // Starts at the scheme: Workbox only matches other origins from the start of the URL.
            urlPattern: /^https?:\/\/.*\/public\/models\/.*/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'dish-models',
              expiration: { maxEntries: 20, purgeOnQuotaError: true },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
      // Shared Zod schemas and constants (packages/shared)
      '@hola/shared': path.resolve(__dirname, './packages/shared/src'),
    },
  },

  // The API lives in the Hola-Plate-API repository. Proxying keeps the refresh cookie same-origin.
  server: {
    // Lets a Cloudflare quick tunnel serve the site over https, which phone cameras require.
    allowedHosts: ['.trycloudflare.com'],
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        rewrite: requestPath => requestPath.replace(/^\/api/, ''),
      },
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
