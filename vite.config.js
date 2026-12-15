import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { services } from './src/data/site.js'

const siteOrigin = 'https://www.pesticore.com'
const publicPaths = ['/', '/about', '/services', '/deep-cleaning', '/pricing', '/sectors', '/branches', '/booking', '/contact', '/privacy-policy', '/terms-conditions']

const sitemap = {
  name: 'pesticore-sitemap',
  apply: 'build',
  generateBundle() {
    const paths = [...publicPaths, ...services.map(({ slug }) => `/services/${encodeURIComponent(slug)}`)]
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...paths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n'),
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
    })
  },
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sitemap,
    ViteImageOptimizer({
      jpg: { quality: 78 },
      jpeg: { quality: 78 },
      png: { quality: 78 },
      webp: { quality: 78 },
      svg: {
        multipass: true,
      },
    }),
  ],
})
