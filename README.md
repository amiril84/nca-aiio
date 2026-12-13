# NCA-AIIO Master Study Hub

Interactive study pages for the NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) exam.

Live site: https://nca-aiio.masaril.dev

## Layout

- `public/index.html` — the Master Study Hub
- `public/lessons/L{lesson}-{part}.html` — one page per lesson part (plus `public/lessons/img/`)
- `public/quizzes/` — practice exam engine (`quiz.html`) and question banks (`bank/*.js`)
- `wrangler.jsonc` — Cloudflare Workers static-assets config (custom domain `nca-aiio.masaril.dev`)

## How updates flow

The pages are built in a Claude Project and published as Claude artifacts. After each lesson or hub change,
Claude commits the same files here. Every push to `main` triggers a Cloudflare Workers Build, which runs
`npx wrangler deploy` and publishes `public/` to the site.
