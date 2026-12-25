# KOTOBA 言葉

A Japanese-only learning platform: structured lessons from kana to the start of N3, a Kana Dojo with stroke order, real-life role-plays for living in Japan, shadowing, themed vocabulary decks, spaced-repetition revision, a Kanji Lab, reading / listening / speaking / writing studios, JLPT practice, a Tech Lab for developers, and an AI tutor (Sensei).

> 言葉から、世界が広がる。 — Through language, the world opens up.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # unit tests (Vitest)
npm run build && npm run test:e2e   # browser test in installed Google Chrome, mobile + desktop
CHROME_PATH=/path/to/chromium npm run test:e2e   # or any Chromium build
```

No configuration is needed. With no environment variables KOTOBA runs in **local mode**: all learner data is stored in this browser (`localStorage`), and the app says so.

## What works today, and what does not

| Area | State |
| --- | --- |
| Landing, onboarding, placement assessment, learning plan | Working |
| Dashboard, analytics | Working — every number is computed from recorded activity |
| Lessons | 54 published: hiragana (15, incl. voiced and combined sounds), katakana (14, incl. loanword sounds), sound & rhythm, N5 (17), N4 (4), N3 (3). N2/N1 are outlines only |
| Exercises | Multiple choice, word order, typing; every answer is explained |
| Revision | SM-2 style scheduler, Again/Hard/Good/Easy, custom cards, mastery by repeated recall |
| Kana Dojo | Every hiragana and katakana (basic, voiced, combined, loanword sounds) with animated stroke order, device audio, tracing over the stroke guide, drills, and strong/weak marks from your own results |
| Kanji Lab | 97 beginner kanji (about the N5 range) with readings, compounds, look-alikes, reading quiz, **animated stroke order** (KanjiVG) and tracing. Stroke counts are checked against KanjiVG in the tests |
| Vocabulary | 171 everyday N5 words in 11 themed decks; add a deck to revision, quiz it, hear each word |
| Live in Japan | 9 role-plays (convenience store, restaurant, station, directions, hotel, clothes shop, pharmacy, emergency call, “when you don’t understand”) with cultural notes. Answer by choosing or by speaking; answers are explained |
| Shadowing | Every role-play line at three speeds, “speak along” or “repeat after”, with your own recording to compare (kept in the tab, never uploaded) and an optional recogniser check |
| Reading / Writing | 3 graded passages with furigana control; typing drills; diary. Writing feedback needs Sensei |
| Listening / Speaking | Uses the device's speech synthesis and the browser's speech recognition. **No recorded native audio**; speaking checks show whether the recogniser understood you, not a pronunciation or pitch-accent score |
| JLPT centre | N5/N4/N3 short practice sets (original questions), timed or untimed, history and weak-area analysis. Not full-length papers; never an official score |
| Tech Lab | Vocabulary, 8 exercises, self-checked written responses |
| 30/60/90-day challenges | Day-by-day programme generated from published lessons and your daily minutes |
| AI Sensei | Code complete (8 modes, provider-independent edge function) but **not connected and never run against a live provider**. Offline lesson search and weak-point drill work without it |
| Accounts & cloud sync | **Not implemented.** The Postgres schema with RLS is written (`supabase/migrations`) but has never been applied to a real project |

### Content honesty

All lessons, passages, questions and role-plays are original and were written without review by a qualified native-speaking teacher. Treat them as a draft curriculum: have them checked before relying on them or offering them to others. The JLPT publishes no official vocabulary, kanji or grammar lists, so level labels follow common teaching convention. Official exam section times are taken from jlpt.jp. KOTOBA is not affiliated with the JLPT.

## Licences

Stroke-order data comes from KanjiVG (CC BY-SA 3.0); see [NOTICE.md](NOTICE.md). No licence has been chosen yet for KOTOBA's own code and content.

## Switching on AI Sensei

1. Create a Supabase project. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Set server-side secrets (these never reach the browser):
   ```bash
   supabase secrets set AI_PROVIDER=anthropic AI_API_KEY=... AI_MODEL=<model id>
   # or: AI_PROVIDER=openai-compatible AI_BASE_URL=https://api.openai.com/v1
   supabase secrets set ALLOWED_ORIGIN=https://your-site.example
   ```
3. `supabase functions deploy sensei`, then restart the app.

To change model or provider later, change the secrets — no app code changes. Note: until accounts exist, the function accepts any request carrying your public anon key, so anyone who finds your site could spend your AI credit. Keep the deployment private or add a usage cap at your provider.

## Deployment

Static build (`npm run build` → `dist/`).

- **GitHub Pages (live):** `.github/workflows/pages.yml` tests, builds with `BASE_PATH=/framework/` and publishes to https://pankqx.github.io/framework/ on every push to `main`. Pages cannot send HTTP headers, so that build puts the security policy in a `<meta>` tag, and `404.html` (a copy of the app) makes deep links work.

- **Vercel:** import the repo; framework preset Vite. `vercel.json` already rewrites all routes to `index.html` and sets the security headers.
- **Cloudflare Pages:** build command `npm run build`, output `dist`. `public/_redirects` handles routing and `public/_headers` the security headers.

The security headers (a strict Content-Security-Policy, microphone allowed only for this site, no framing) are also served by `npm run preview`, so the browser test runs under them. If you change the inline theme script in `index.html`, update its hash in both files; a unit test checks it.

Set the two `VITE_` variables in the host's dashboard if you use Supabase.

## Environment variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Browser (public) | Where Sensei requests are sent. Optional |
| `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL` | Edge function secrets only | Which model answers as Sensei |
| `ALLOWED_ORIGIN` | Edge function secret | CORS origin for the function (defaults to `*`) |

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

Designed & engineered with curiosity.
