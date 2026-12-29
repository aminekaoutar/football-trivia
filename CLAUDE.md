# Football Trivia

Real-time multiplayer football trivia. Flutter app, Node/TypeScript game server, Supabase, Firebase.
Read `docs/BRIEF.md` (requirements) and `PLAN.md` (architecture, rules, phases) before working.

## Status
Phase 1a. PLAN.md approved 2026-12-29; costs to be discussed later, so do not sign up for or buy anything.
Three visual directions: `docs/design/directions/index.html`. The owner has not picked one explicitly.
Full game-flow prototype (look approved by the owner: Penalty style with sticker characters): `docs/design/prototype/`. Next: Flutter app; waiting on the Android SDK licence, test phone and minimum age.
Owner feedback 2026-12-29: every mode needs its own flow (friends: invite or link, then find an opposing team), 3v3 must show teams, and question types must be varied.
Question bank: `docs/design/prototype/bank.js` (hand-written, unsourced) and `bank2.js` (about 1,900, generated from Wikidata by
`content/build/questions.py`, each with a source in `s`; do not edit by hand, add faults to `BLOCK` there). All drafts, tagged with fields in `f`.
Build steps and data sources: `content/build/README.md`. Pictures: openly licensed only, recorded in `docs/CREDITS.md`.
Lineup mode: everyone writes the names at once; 53 draft teams in `clubs.js`, `clubs2.js` and `clubs3.js`. The owner wants a real pre-match team photo in every Lineup match.
Battle Royale: no knockout before question 6; see PLAN.md section 5.
Real club badges are not used (trademarks, brief); guess-the-club uses a blank crest with clues.
Working assumption, not yet confirmed: players are 13+.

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
