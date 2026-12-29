# Football Trivia: Plan

Status: **waiting for approval. No app code has been written.**
The full brief is in [docs/BRIEF.md](docs/BRIEF.md). Prices, versions and Play rules were checked on 2026-12-29.

## 1. The short version

- **The phone app** (Flutter) draws the game and sends taps. It never knows the right answer early.
- **The game server** (Node.js) is the referee: it picks questions, runs clocks, marks answers and decides who is out.
- **Supabase** holds accounts, profiles, questions and results.
- **Firebase** sends notifications and reports crashes.

```mermaid
flowchart LR
  App[Flutter app] -- live match, WebSocket --> GS[Game server]
  App -- sign-in, own profile --> SB[(Supabase)]
  Admin[Admin web page] -- HTTPS --> GS
  GS -- questions, results --> SB
  GS -- notifications --> FCM[Firebase]
  FCM --> App
  App -- crash reports --> CR[Crashlytics]
```

## 2. Decisions

| Topic | Decision | Why |
|---|---|---|
| App | Flutter 3.50, Riverpod 3, go_router | Your stack; all current and maintained |
| Server | Node 26 LTS, TypeScript, `ws`, Fastify, Zod | Small and well known; Zod rejects malformed messages |
| Match state | In memory, on one server | Simplest reliable start. If the server crashes, live matches are cancelled with no rating change |
| Accounts | Supabase Auth: Google, emailed code, anonymous guest | A guest upgrades by linking an identity to the same user ID, so progress is kept |
| Admin and public web pages | Served by the game server | Avoids another hosting account |
| Hosting | Fly.io, Paris by default | Low cost and always on. Packaged with Docker so it can move. Render ($7/month, documents unlimited WebSocket duration) is the fallback if our connection test fails |
| Environments | Two Supabase projects: dev and production | The free plan allows two. Running Supabase locally is too heavy for an 8 GB Mac, so CI does it |
| Testing device | Your real Android phone | An emulator would struggle in 8 GB, and real phones reveal real problems |
| Animation | Flutter custom painting, shaders and small particle systems; Lottie where useful | Can be written, reviewed and tuned in code |
| App name | One config file, read by the app and Android build | Easy to rename |

**No change to your stack, with one caveat: Rive.** Rive characters are made by hand in Rive's visual editor,
which I can't rely on doing from here. I will draw and animate in code. If you later hire an animator,
Rive files can be added.

### Monthly cost

| Stage | Supabase | Server | Total |
|---|---|---|---|
| Building and friends testing | Free | Fly 512 MB, $3.69 | **about $4** |
| Public launch | Pro, $25 | Fly 1 GB, $6.70 to about $8 depending on region | **about $32 to $35** |

- One-time: Google Play registration, **$25**.
- Firebase Cloud Messaging and Crashlytics are free.
- Probably also a domain name, billed yearly, for sending sign-in emails and hosting the privacy page.
- Free Supabase projects **pause after a week without activity and have no backups**. That is why production moves to
  Pro before public launch.
- Heavy traffic costs extra. The load test in phase 7 will show how many players one server handles.

## 3. Repository

```
app/        Flutter app (lib/core, lib/design, lib/l10n, lib/features/<feature>)
server/     src/engine (pure rules, no network), src/modes, src/net, src/matchmaking, src/questions, src/admin
admin/      Admin web page (React + Vite)
supabase/   Migrations, access rules, seed data
shared/     Message schemas and answer-matching test cases used by both app and server
docs/       BRIEF, DESIGN, TOOLS, CREDITS, PLAY_STORE_CHECKLIST
```

`src/engine` takes "state + event" and returns "new state + effects". It has no real clock or network, so whole matches,
ties and disconnects can be tested in milliseconds.

## 4. Match state machine

```mermaid
stateDiagram-v2
  [*] --> LOBBY
  LOBBY --> INTRO: enough players ready
  INTRO --> COUNTDOWN
  COUNTDOWN --> PICKING: Challenge mode
  PICKING --> OPEN: card chosen or timeout
  COUNTDOWN --> OPEN: other modes
  OPEN --> LOCKED: all answered or time up
  LOCKED --> REVEAL: server marks answers
  REVEAL --> COUNTDOWN: match continues
  REVEAL --> SUDDEN_DEATH: tie or everyone would be out
  SUDDEN_DEATH --> COUNTDOWN
  REVEAL --> FINISHED: winner decided
  LOBBY --> CANCELLED
  INTRO --> CANCELLED: server failure
  FINISHED --> [*]
  CANCELLED --> [*]
```

Each player also has a state: `active`, `disconnected` (30-second rejoin window), `eliminated`, `spectating` or `left`.
Sudden death is a flag on later rounds, not a separate copy of the logic. In Lineup mode, every player answers many times while the round is `OPEN`.

### Fair timing
1. The server pings each player to estimate delay and clock offset.
2. The countdown carries a shared start time. Pictures load during it, but question text is sent only at opening.
3. Answer time is measured on the server, minus a delay allowance capped at 300 ms so it can't be exploited.
4. The first valid answer counts. Repeats are ignored; implausibly fast answers are flagged for review.
5. Right or wrong is shown to everyone together, only after the round closes.
6. On reconnecting, the app receives a full snapshot of the match.

### Keeping answers secret
- The app cannot read the questions table at all.
- **Pictures:** if the app did the blurring, a cheat could open the clear original. The server prepares each blurred or
  cropped stage in advance and releases them one at a time, under random file names.
- Hints are also sent one by one.
- Someone can still search the web on a second device. Short timers limit this but nothing fully prevents it.

## 5. Game rules, including gaps I filled

All numbers are server config. **(+)** marks something your brief didn't specify.

**Battle Royale** (revised 2026-12-29 after owner feedback)
- 6 players, 2 lives, 15-second timer falling gradually to 8 seconds **(+)**.
- Question 1 is a free warm-up, and **nobody can be knocked out before question 6** **(+)**. Difficulty climbs from there.
- **Golden ball** rounds (questions 5 and 9): the fastest correct answer wins back a life, or a keeper save at full lives **(+)**.
- **Keeper save:** the first run of 3 correct answers blocks the next miss, once per match **(+)**.
- **VAR:** once per match, remove two wrong answers. The server chooses which, so nothing leaks **(+)**.
- **Penalty shootout:** the last two players go one against one; score when the other misses and you win **(+)**.
- If everyone left would go out together, nobody does and the next round decides.
- The match stops after 18 questions **(+)**: most lives, then most points.
- Prototype balance check, 30 simulated matches: first knockout at question 6 to 11 (average 7.6), length 9 to 19 (average 15.6).
  The bots' skill is invented, so tune this again with real players.

**Choosing the field** (owner request, 2026-12-29): Battle Royale, Duel, Team Battle and Free-for-all
- Question 1 is the kick-off, with mixed questions. The fastest correct answer chooses the field for the next questions.
- Fields: World Cup, Champions League, Calcio, Premier League, La Liga, Africa & Arab, Nationalities, Surprise teams.
- The choice returns after question 4, or after questions 5, 9 and 13 in Battle Royale **(+)**. A field can't be chosen twice in a match **(+)**.
- 8 seconds to choose, otherwise the server picks. If nobody is right, the next question decides **(+)**.
- The host can switch it off **(+)**. "Fastest" uses server time with the delay allowance from section 4.
- Challenge and Lineup don't use it, because players already choose there.

**Duel:** 100 points per correct answer plus up to 50 for speed **(+)**. A tie uses the same sudden death.

**Team Battle:** same scoring, summed. In a tie, teams play sudden-death rounds; the higher round score wins **(+)**.

**Free-for-all:** equal points are separated by number correct, then total answer time **(+)**.

**Challenge:** 5 turns each **(+)**, 10 seconds to pick a card, three different difficulties offered. A correct answer earns
100 to 300 points by difficulty **(+)**. If nobody picks in time, the server chooses the easiest card.

**Lineup** (changed at the owner's request, 2026-12-29): everyone writes the names at the same time
- 4 players see the same famous club team: a real photo with players numbered 1 to 11, or shirts on a pitch when no free photo exists.
- Each player fills a private sheet. Others see only how many names you have, never which ones.
- 3 teams a match, 75 seconds each **(+)**: first a real photo of a team lined up before a match (11 modern ones, numbered by shirt number),
  then a drawn medium team, then a hard one, which is an old team photo in about two matches out of five. Finalists and surprise teams count
  as much as champions. Each player is shown by a licensed photo where one exists. First letters appear for the last 25 seconds; the server sends them only then **(+)**.
- 10 points a name, 5 more for finding it first, 20 more for a full team **(+)**. No penalty for a wrong name.
- No suggestions while typing. Surnames are enough; small spelling mistakes pass, in Latin or Arabic letters. The server does the matching
  and limits how fast names can be sent.
- Prototype: 53 teams in `clubs.js`, `clubs2.js` (built by `content/build/lineups.py`) and `clubs3.js` (team photos, `content/build/teamphotos.py`). The finals were matched against Wikipedia line-ups; the 3 photo teams follow
  the Wikimedia Commons captions. On-pitch positions are from memory. All stay drafts until reviewed.

**Typed answers:** one submission per question **(+)**, so nobody can guess repeatedly.

## 6. Ratings

**Glicko-2, separately per ranked mode.** It tracks both skill and how certain we are, so new players settle quickly.

- **1v1:** standard Glicko-2, updated after each match.
- **Free-for-all and Battle Royale:** finishing order becomes a mini-match against each opponent (ahead = win, behind = loss,
  out on the same question = draw). Each counts 1/(players - 1), so one big match doesn't move a rating five times as much.
- **3v3:** each player is compared with the other team's average rating. Teammates share the result, not a points-based split,
  which would reward selfish play. If a teammate leaves, the others' loss is halved.
- **Leaving** counts as last place. Repeated leaving adds a queue cooldown.
- **Ranked:** Battle Royale, Duel, 3v3, free-for-all, Challenge. **Lineup is unranked at first**, until it has enough lineups.
- **Never ranked:** private rooms, practice and any match containing a bot.

Start at 1500; a tier appears after 5 matches. Bronze below 1200, Silver 1200, Gold 1400, Platinum 1600, Diamond 1800, Legend 2000.
New season: ratings move halfway back to 1500 and uncertainty rises. XP and levels never drop.

**Matchmaking:** starts at ±100 rating and widens by 50 every 3 seconds. After 20 seconds, it offers a labelled bot match.

## 7. Database

Every table has row-level security. "Server" means no access from the app; it goes through the game server.

| Table | Main fields | App access |
|---|---|---|
| `profiles` | id, nickname (unique, normalised), avatar, country, favourite_club, language, xp, level | Read public fields; edit own through the server |
| `user_private` | user_id, age band, terms accepted, settings | Own row |
| `user_roles`, `sanctions` | role; warn, mute or ban, reason, expiry | Server |
| `avatar_uploads` | file, status (pending, approved, rejected), reviewer | Own rows |
| `device_tokens` | FCM token, language | Own rows |
| `categories` | slug, names in 3 languages | Read |
| `questions` | type, category, difficulty, valid_as_of, status, payload, fact_source, needs_review, times_shown, times_correct | Server |
| `question_texts` | question, language, prompt, options, hints, explanation | Server |
| `question_media` | question, stage, file, author, source, licence | Server; credits are published separately |
| `question_reports` | question, reporter, reason | Create own |
| `entities` | player, club, stadium or competition; names in 3 languages | Read, for autocomplete |
| `entity_aliases` | entity, language, alias, normalised form, ambiguous flag | Read |
| `lineups`, `lineup_slots` | match facts, formation, source; position, entity | Server |
| `seen_questions` | user, question, last_seen | Server |
| `matches` | mode, ranked, had_bots, season, config snapshot, status, times | Participants |
| `match_players` | match, user or bot, team, place, score, rating before and after, xp | Participants |
| `match_answers` | match, round, player, answer, correct, time, flags | Server |
| `ratings` | user, mode, season, rating, deviation, volatility, games | Read |
| `seasons` | start, end | Read |
| `friendships`, `blocks` | users, status | Own rows |
| `user_reports` | reporter, target, reason, status | Create own |
| `daily_challenges`, `daily_results`, `streaks` | date, questions; score; current and best | Own results; no early questions |
| `achievements`, `user_achievements` | rule; user, date | Read |
| `game_config` | key, value, version | Server |
| `blocked_terms` | language, term | Server |

Deleting an account removes the profile, photo, tokens and friendships. Match history keeps an anonymous "Deleted player",
so opponents' records still make sense.

Only the server can write scores, XP, ratings or results.

## 8. Matching typed answers

1. **Normalise:** lower case, remove accents and punctuation; in Arabic unify alef, hamza, taa marbuta and yaa, and drop diacritics.
2. **Exact match** against the name and aliases in every language.
3. **Surname only** if it is unambiguous across the full player list.
4. **Small typos:** none allowed for very short names, 1 for medium, 2 for long. Refused when the text is equally close to someone else.

Tapping an autocomplete suggestion sends that player's ID, so no guessing is needed. The list is stored on the phone for speed and never
hints which entry is right. App and server run the same shared test cases.

## 9. Questions: the biggest risk

**100 questions cover only about 6 to 10 matches before repeats.** Unseen questions always come first and none repeats inside a match. That suits testing, not launch. I suggest **at least 1,000 approved
questions** before going public. The CSV import and admin panel are built with that in mind.

- Every question has a source, starts as draft and needs your approval. I can draft; a person should confirm facts and Arabic and French wording.
- Public matches use approved questions only. The dev build can also show drafts.
- **Real pictures:** Wikimedia Commons only, with author, licence and source recorded and shown on a credits screen. Player photos are
  uncovered tile by tile, not edited. Old national-team photos marked public domain may be so only in some countries; have this checked.
- **Player photos:** a free licence covers the photographer's copyright, not always the player's own image rights. Some licences also
  put conditions on edited versions such as crops. A professional should review this before launch; the other question types work without photos.

## 10. Safety and Google Play

| Current rule | What we do |
|---|---|
| New apps must target Android 16 (API 36) or higher | Set at build time, rechecked in phase 7 |
| New personal accounts need **12 testers for 14 continuous days**, then review, usually up to 7 days | Start finding 12 people early. Allow at least 3 to 4 weeks between a finished app and release |
| Accounts must be deletable in the app and from a web page | Both |
| Terms accepted before posting content; reporting, blocking and moderation | All included |
| Extra rules if children are in the audience | Depends on your answer about age |

Photo uploads stay **off** until the review queue exists in phase 4. Until then players use preset avatars.
Custom questions appear only in private rooms, after a word filter, and can be reported. A word filter won't catch everything.

## 11. Testing

- **Rules:** lives, simultaneous eliminations, sudden death, ties, ratings, answer matching.
- **Whole matches:** simulated players in every mode, with disconnects, duplicates and late answers.
- **Screens:** key screens compared in Arabic and English, with large text.
- **Load:** simulated players measure capacity and delay.
- **Every push:** formatting, analysis, tests, database access-rule tests and an Android build on GitHub Actions.

## 12. Phases

| Phase | What you can do at the end |
|---|---|
| 1a. Design | Open 3 visual directions on your phone and pick one |
| 1b. Foundation | Install the app, sign in, edit your profile, switch language |
| 2. First playable | Play a Duel with a friend on two phones by room code |
| 3. Battle Royale | Play 6-player matches with bots, get knocked out, spectate, reconnect |
| 4. Questions | Play every question type; manage them in the admin panel |
| 5. More modes | Play 3v3, free-for-all, Challenge and Lineup |
| 6. Progression and social | Climb ranks, add friends, get notifications |
| 7. Launch | Run the closed test, then publish |

Small changes to your order:
- Phase 2 includes about 30 sourced multiple-choice questions, so there is something to play.
- Crash reporting starts in phase 2, not at the end.
- Reporting and blocking arrive with the first public queue, in phase 3.

## 13. Tools

**Already installed:** design and motion skills. frontend-design will guide the visual directions. The GSAP skills are for web pages and
won't be used in the Flutter app.

**Phase 1, each read before installing:**
- [flutter/agent-plugins](https://github.com/flutter/agent-plugins): official Flutter and Dart skills (layout, localisation, tests)
- [supabase/agent-skills](https://github.com/supabase/agent-skills): official Supabase and Postgres skills
- Flutter SDK, Android command-line tools and a newer Java. This Mac has Java 11, which is too old for current Android builds.

`docs/TOOLS.md` will record what is actually installed.

## 14. Main risks

| Risk | Response |
|---|---|
| Not enough good questions | Start building the question bank in phase 4 |
| Empty queues at launch | Bot offer, friend rooms, and opening only some public modes at first |
| Original art looks amateur | Judge it in phase 1a. An illustrator remains an option, with your approval |
| Animations slow on cheap phones | Measure on a real low-end phone each phase; reduced-motion mode |
| One server is one point of failure | Matches cancel safely; add servers when numbers justify it |

## 15. Questions

**Blocking**
1. **What is the youngest age you want to allow?** Recommended: 13+, with a neutral age question at sign-up. Allowing younger children
   brings Google's extra rules for children's apps and stricter privacy duties. The right age also varies by country, so a professional should confirm it.
2. **Which Android phone will you test on** (model and Android version), and can you borrow a second for phase 2?
3. **May I guide you through creating a free Supabase account and a Google Cloud project** in phase 1b? They are needed for sign-in. No card should be needed at that stage.

**Not blocking: I'll use these defaults unless you object**
- Modern Standard Arabic, with Western digits (1, 2, 3).
- Server in Paris. Tell me if most players will be far from Europe or North Africa.
- The rules marked **(+)** in section 5, and Lineup unranked at first.
- Code stays on this Mac until you approve a private GitHub repository, which the automatic checks need.
