import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need a full address. Vercel provides it at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', host ? `https://${host}` : ''),
}

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), siteUrl],
})
