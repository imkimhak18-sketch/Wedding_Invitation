import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), 'SITE_URL')
  const siteUrl = SITE_URL
    || (process.env.NETLIFY && process.env.URL)
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    || process.env.CF_PAGES_URL

  return {
    plugins: [
      vue(),
      tailwindcss(),
      {
        name: 'absolute-social-preview-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            if (!siteUrl) return html
            const pageUrl = new URL(siteUrl)
            if (!['https:', 'http:'].includes(pageUrl.protocol)) {
              throw new Error('SITE_URL must be an HTTP or HTTPS URL')
            }
            pageUrl.search = ''
            pageUrl.hash = ''
            if (!pageUrl.pathname.endsWith('/')) pageUrl.pathname += '/'
            const imageUrl = new URL('images/couple/social-cover.jpg', pageUrl)
            return html.replace('%BASE_URL%images/couple/social-cover.jpg', imageUrl.href)
          },
        },
      },
    ],
  }
})
