import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// The production security headers (vercel.json) are also served by `vite preview`, so the browser test runs under the same CSP.
const deployHeaders = Object.fromEntries(
  (JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')) as { headers: { headers: { key: string; value: string }[] }[] }).headers[0]!.headers.map((h) => [h.key, h.value]),
)

// GitHub Pages cannot send HTTP headers, so the Pages build carries the same policy in a <meta> tag
// (frame-ancestors is dropped: browsers ignore it in meta).
const pagesCsp = (): Plugin => ({
  name: 'pages-csp',
  transformIndexHtml: (html) =>
    process.env.PAGES === '1'
      ? html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${deployHeaders['Content-Security-Policy']!.replace(/;\s*frame-ancestors[^;]*/, '')}" />`)
      : html,
})

export default defineConfig({
  // Served from a sub-path on GitHub Pages (https://pankqx.github.io/framework/); '/' everywhere else.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), pagesCsp()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  preview: { headers: deployHeaders },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
})
