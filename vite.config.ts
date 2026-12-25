import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// The production security headers (vercel.json) are also served by `vite preview`, so the browser test runs under the same CSP.
const deployHeaders = Object.fromEntries(
  (JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')) as { headers: { headers: { key: string; value: string }[] }[] }).headers[0]!.headers.map((h) => [h.key, h.value]),
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  preview: { headers: deployHeaders },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
})
