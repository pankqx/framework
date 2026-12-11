# AGENTS.md: KOTOBA 言葉 — Japanese learning platform

Instructions for AI coding agents (Claude Code, Codex, Cursor, Copilot and others) working in this repository. People can read it too.

## What this is
Japanese-only learning platform: lessons from kana to the start of N3, spaced repetition, Kanji Lab, reading/listening/speaking/writing studios, JLPT practice and an AI tutor (Sensei).

## Stack
React + TypeScript + Vite, Tailwind, TanStack Query, Zod, Motion, Supabase (`supabase/`), Vitest + Playwright.

## Run it
```bash
npm install
npm run dev
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Deploy
Vercel (`vercel.json`).

## Layout
- `docs/`: documentation and notes
- `e2e/`: end-to-end tests
- `public/`: static files copied as-is
- `src/`: application source
- `supabase/`: database migrations and policies
- `tests/`: automated tests

## Project rules
- Keys only in `.env`; keep `.env.example` updated.

## Owner rules (same in every one of Pankaj's repos)

### Git identity: hard rule
- Author every commit as the owner only:
  ```bash
  git config user.name "pankqx"
  git config user.email "pankqx@gmail.com"
  ```
- Never commit with `17rhytms@gmail.com` or any other email.
- No `Co-Authored-By` lines, no "Generated with ..." lines, no AI or tool names and no session links in commit messages, PR titles or PR descriptions.
- Small commits with plain messages that say what changed. Never push a broken build to `main`.

### Safety
- Never commit secrets: `.env` files, API keys, tokens, service-role keys, passwords. Keep `.env.example` (if any) up to date with the names only.
- Do not commit `node_modules/`, build output, caches or editor junk.
- Do not add a dependency without saying what it does and why it is needed.

### Working with Pankaj
- Pankaj rebuilds and extends these projects himself with his private build guides. When he asks how something works or asks for help with a step, explain it in plain English and give a hint first. Write the full solution only when he asks for it.
- Prefer readable code over clever code. Add a short comment where the reason is not obvious.
- Update the README when setup or behaviour changes.
