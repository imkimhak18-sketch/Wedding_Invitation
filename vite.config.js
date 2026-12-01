import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { SITE_URL = 'https://wedding-hm-alpha.vercel.app' } = loadEnv(mode, process.cwd(), 'SITE_URL')

  return {
    plugins: [
      vue(),
      tailwindcss(),
      {
        name: 'absolute-social-preview-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            const pageUrl = new URL(SITE_URL)
            if (!['https:', 'http:'].includes(pageUrl.protocol)) {
              throw new Error('SITE_URL must be an HTTP or HTTPS URL')
            }
            pageUrl.search = ''
            pageUrl.hash = ''
            if (!pageUrl.pathname.endsWith('/')) pageUrl.pathname += '/'
            return html.replaceAll('%SITE_URL%', pageUrl.href)
          },
        },
      },
    ],
  }
})
