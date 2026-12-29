# Football Trivia

Real-time multiplayer football trivia. Flutter app, Node/TypeScript game server, Supabase, Firebase.
Read `docs/BRIEF.md` (requirements) and `PLAN.md` (architecture, rules, phases) before working.

## Status
Planning. Waiting for the owner's approval of PLAN.md. No app code yet.

## Working rules
- The owner is new to mobile development: explain briefly in plain language and give exact steps.
- Work phase by phase. After each phase the app must run; stop, explain how to test on a phone, wait for feedback.
- Ask first for anything that costs money, needs a new account, or touches personal files or accounts.
- Commit after each working step. Never commit secrets; keep `.env.example` current.
- Record installed tools in `docs/TOOLS.md` and assets with licences in `docs/CREDITS.md`.

## Invariants
- The server decides everything. Never send a correct answer, or anything revealing it, before the round closes.
- All tunable numbers live in server config. The app name lives in one config location.
- No hard-coded UI text: Arabic, English, French. Check Arabic right-to-left on every screen.
- Row-level security on every table exposed to clients.
- Do not invent facts or scrape images. Every question needs a source and starts as draft.

## Commands
None yet. Add them as each package is created.
