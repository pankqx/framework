import { describe, expect, it } from 'vitest'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

describe('deploy security headers', () => {
  const vercel = JSON.parse(read('vercel.json')) as { headers: { headers: { key: string; value: string }[] }[] }
  const headers = Object.fromEntries(vercel.headers[0]!.headers.map((h) => [h.key, h.value]))
  it('allows the inline theme script by hash, and nothing else inline', () => {
    const inline = /<script>([\s\S]*?)<\/script>/.exec(read('index.html'))![1]!
    const hash = createHash('sha256').update(inline).digest('base64')
    expect(headers['Content-Security-Policy']).toContain(`'sha256-${hash}'`)
    expect(headers['Content-Security-Policy']).not.toContain("'unsafe-eval'")
    expect(headers['Content-Security-Policy']).toMatch(/script-src 'self' 'sha256-[^ ;]+';/)
  })
  it('is the same for Vercel and Cloudflare Pages', () => {
    const cf = read('public/_headers')
    for (const [k, v] of Object.entries(headers)) expect(cf).toContain(`${k}: ${v}`)
  })
})
