# Original brief

Build an online multiplayer football trivia game (Android, Google Play)
Your role and how to work

You are the lead engineer on this project. I have not built mobile apps before, so make the technical decisions yourself, explain them briefly in plain language, and give me exact steps whenever I need to do something (create an account, copy a key, run a command).

Start by reading this whole brief. Then write PLAN.md with the architecture, database schema, game state machine and phases. Ask me only the questions that block you, and wait for my go-ahead before coding.
Build in the phases listed at the end. After each phase the app must run. Stop, tell me how to test it on my phone, and wait for my feedback.
Create a CLAUDE.md with the project commands, conventions and decisions, and keep it current.
Commit after each working step. Never commit secrets: use .env files and provide a .env.example.
Use current stable versions of all packages. Check the official docs rather than relying on memory.
Freedom to use tools

You are free to find, download and install whatever helps you do this well: Claude Code skills, plugins, MCP servers, packages, command-line tools, fonts, animation tools, sounds and open assets. Look for useful design, animation, Flutter and testing skills before starting, and do not limit yourself to what is already installed. You do not need to ask me about each free tool.

A few limits:

Use official or well-known, maintained sources, and read a skill, plugin or script before installing or running it.
Check that licences allow use in a commercial app, and record assets in docs/CREDITS.md.
Ask me first for anything that costs money, needs a new account, or needs access to my personal files or accounts.
List what you installed and why in docs/TOOLS.md.
The product

A real-time football (soccer) trivia game where people compete online: 1v1, 3v3 teams, 4-player free-for-all, and a battle royale where wrong answers knock you out until one player is left.

Working title: "Football Trivia" (placeholder; keep the app name in one config location so I can change it).
Audience: football fans who speak Arabic, French or English.
Feel: fast, competitive and social. A match should take about 3 to 6 minutes.
Tech stack

Use this unless you find a strong reason not to. If so, tell me before changing it.

App: Flutter (Dart), with Riverpod for state and go_router for navigation. Android first, but keep the code iOS-ready.
Game server: Node.js + TypeScript with WebSockets. It owns matchmaking, rooms, timers, scoring and eliminations.
Accounts, database, images: Supabase (Auth, Postgres, Storage), with row-level security on every table exposed to clients.
Push notifications: Firebase Cloud Messaging.
Crash reporting: Firebase Crashlytics.
Repo: one monorepo with app/, server/, admin/, supabase/ and docs/.

Choose hosting that is cheap to start with and supports long-lived WebSocket connections. Tell me the expected monthly cost before I sign up for anything.

Game modes

Put all numbers below in server config so they can be tuned without an app update.

1. Battle Royale (main mode)
6 players by default. Support other lobby sizes through config.
Everyone gets the same question at the same time, with a 15-second timer.
Each player has 2 lives. A wrong answer or no answer costs one life. The second miss in the match knocks the player out. Misses do not need to be consecutive.
Questions get harder and timers get shorter as the match continues.
If every remaining player would be knocked out on the same question, nobody is eliminated: those players go to sudden death. In sudden death, a round where some answer correctly and others miss eliminates those who missed. After 5 sudden-death rounds with no winner, the fastest total correct-answer time wins.
Knocked-out players can spectate or leave. Show a strong elimination animation and a live "players left" counter.
2. Duel (1v1)
10 questions. Points for correct answers, plus a small speed bonus.
A tie goes to sudden death.
3. Team Battle (3v3)
Both teams get the same questions. The team score is the sum of its players' points.
Players can queue alone or as a party of friends.
Team members have quick preset messages and emojis.
4. Free-for-all (4 players)
Everyone against everyone for 10 questions. Final ranking is by points.
5. Challenge mode ("pick a question for your opponent")
1v1, turn by turn. On your turn you see 3 question cards showing only the category, type and difficulty, and choose which one your opponent must answer.
Harder questions give your opponent more points if they answer correctly, so the choice is a real risk.
In private rooms with friends, players may also write their own question for the opponent. These custom questions are never used in public or ranked matches.
6. Lineup mode
Show a team lineup from a famous match with all names hidden. Players take turns naming someone in it.
A correct name is revealed on the pitch and cannot be used again. A wrong name, a repeat or a timeout costs a life.
The last player with lives wins. If the lineup is completed first, most correct names wins.
Private rooms and practice
Private rooms with a join code and share link. The host chooses mode, categories, difficulty and number of questions.
Solo practice against bots, with no effect on rank.
Question types

Build a flexible system so new types can be added easily.

Multiple choice: 4 options.
Guess the player from a picture: starts blurred, cropped or as a silhouette, then gradually clears.
Guess the player from hints: hints appear one by one, hardest first. Answering earlier gives more points.
Missing player in a lineup: formation on a pitch with one name hidden.
Career path: a list of clubs in order; guess the player.
True or false.
Guess the club, stadium or competition: from text clues or an image.

Each question stores: type, category, difficulty (1 to 5), text in all three languages, answers in all three languages, accepted alternative spellings, optional image, image source and licence, fact source, "valid as of" date, status (draft, approved, retired) and correct-answer rate.

Typed answers: show autocomplete from a full player/club list, not only the correct answer. Accept small spelling mistakes, missing accents, common nicknames, surnames when unambiguous, and different Arabic spellings (normalise alef, hamza, taa marbuta, yaa and diacritics). Autocomplete must work across scripts, so typing "صلاح" or "Salah" finds the same player. Write thorough unit tests for this.

Content:

Create a sample set of about 100 questions across all types in Arabic, English and French, marked as draft.
Do not invent facts. Prefer settled historical facts, include a source for each question, and flag anything you are unsure of for my review.
Avoid questions whose answer changes over time, unless they state a date.
Avoid showing a player the same question again until they have seen most of the pool.

Image rights (important): do not scrape photos, club badges or league logos from the web. Use openly licensed images with recorded attribution, original illustrations, or placeholders. Draw lineups in code with generic coloured shirts. Add an in-app credits screen. Do not use official league, club or tournament branding in the app name, icon or store listing.

Accounts and progression
Sign in with Google or email. Also allow guest play, with an option to convert to a full account without losing progress.
Profile: unique nickname, avatar (preset or uploaded photo), country, favourite club (text), level, rank, stats and match history.
XP and levels: earned in every online match; levels never go down.
Rank: a skill rating per ranked mode using Elo or Glicko-2, shown as tiers: Bronze, Silver, Gold, Platinum, Diamond, Legend. Explain in PLAN.md how you handle teams and multi-player matches.
Seasons with a soft rank reset, and global, country and friends leaderboards.
Friends: search by nickname, add, invite to a party or match, block and report.
Daily challenge, daily streak and achievements.
Online play requirements
The server decides everything: question selection, timers, answer checking, scores and eliminations. Never send the correct answer to the app before the round closes.
Measure answer time on the server, with fair allowance for network delay.
Show a synchronised countdown before each question, and preload images so everyone sees them together.
If a player disconnects, let them rejoin the match for 30 seconds. Missed questions count as misses.
Matchmaking uses rating and mode, widening the range as waiting time grows. All players in a match see the same question, each in their own language.
If a public queue does not fill in about 20 seconds, offer the player a match with bots. Bots must be clearly labelled, and those matches do not affect rank.
Protect against duplicate submissions, impossible answer times, repeated leaving and request flooding.
Languages
Arabic, English and French from the first screen, using Flutter's localisation files. No hard-coded text.
Full right-to-left layout for Arabic, including navigation, animations and mixed Arabic/Latin names. Do not mirror the pitch, scores or images.
Detect the phone language on first launch and allow changing it instantly in settings.
Use correct plural forms, especially in Arabic, and fonts that look good in both scripts.
Design

Design matters as much as the code here. This must feel like a real football game made by a creative studio, not an app with a football theme on top.

Find the direction first

Before building any screens, study good references: mobile party games, football video games, TV match graphics, vintage match posters, sticker albums, football shirts, scoreboards and fan banners. Take inspiration, but do not copy anyone's work.
Show me 3 clearly different visual directions. For each, mock up the home screen, a live question and an elimination, viewable on my phone. I will pick one or mix them. Do this in phase 1 and wait for my choice.
Then write docs/DESIGN.md with the colours, type, shapes, illustration style, motion and sound rules, and follow it on every screen.

Avoid the typical AI-generated look

No purple or blue gradients, glass cards, glowing blobs, cream backgrounds with serif headings, grids of identical rounded cards, emoji used as icons, or default Material styling.
No safe default fonts. Choose expressive display type with personality, and an Arabic typeface with equal character, not a plain fallback.
Use custom icons, illustrations and textures, bold layouts and varied screen compositions.
Review screenshots of each finished screen and ask: "Could this belong to any other app?" If yes, redesign it.

Football in the motion Make football the language of the interface. Starting ideas, which you should improve on:

Match start: players walk out of the tunnel, then a coin toss or kick-off whistle.
Correct answer: the ball hits the top corner and the net ripples.
Wrong answer: the shot hits the post, goes over the bar or is saved.
Losing a life: a yellow card. Knocked out: a red card, and the player walks off the pitch.
Timer: a referee's watch or a stoppage-time board, with crowd noise rising in the last seconds.
Sudden death: a penalty shootout atmosphere.
Checking a close answer: a short video-review moment.
Winning: trophy lift, confetti and crowd celebration. Level up: a new shirt or player card reveal.
Loading and matchmaking: a ball being juggled, or passes between players as they join.
Small touches: buttons, transitions and pull-to-refresh that behave like a ball, net, chalk line or turnstile.

Making it work

Use Rive, Lottie, Flutter custom painting, shaders, particles or the Flame engine wherever each fits best. Create original characters and art; do not depict real players or clubs.
Keep in-match animations under about 1.5 seconds and never let them delay the timer, hide the question or give some players extra time. Save longer moments for the start and end of a match.
Vary repeated animations so they stay fresh.
Match the animations with original or openly licensed sounds (crowd, whistle, ball strike, net) and haptics. Provide toggles for sound, haptics and reduced motion.
Question and answers must be readable at a glance, with large buttons usable by one thumb.
Never use colour alone to show right or wrong. Support large text and screen readers where the game allows.
Must run smoothly on low-end Android phones.

Main screens: onboarding, sign in, home, mode selection, matchmaking, lobby, match, spectate, results, profile, leaderboard, friends, daily challenge, settings, credits.

Admin panel

A simple, protected web page where I can:

Add, edit, translate, preview, approve and retire questions, and import them in bulk from CSV.
Upload images with their licence information.
See questions that are too easy, too hard or reported by players.
Review reported users, nicknames and photos, then warn, mute or ban.
Safety, privacy and Google Play
Filter offensive nicknames and custom questions in all three languages. Uploaded profile photos must pass moderation before others can see them.
No free-text chat in version 1, only preset messages and emojis.
In-app reporting and blocking.
In-app account deletion, plus a web page for deletion requests.
Collect as little personal data as possible. Prepare drafts of the privacy policy and terms in three languages, and tell me what a professional should review.
Ask me for the target age group before finalising sign-up, because it affects privacy and Play policy.
Before release, check the current official Google Play requirements (target API level, testing rules, data safety, content rating, user-generated content) and write docs/PLAY_STORE_CHECKLIST.md with step-by-step instructions for a first-time publisher.
Prepare a signed Android App Bundle, app icon and store listing text in three languages. Tell me how to back up the signing key.

No ads, in-app purchases, betting or real-money prizes in version 1. Keep the code open to adding cosmetics later.

Testing
Unit tests for scoring, lives, eliminations, sudden death, ratings and answer matching.
Integration tests that simulate complete matches in every mode, including disconnects, simultaneous eliminations and ties.
A load test script using simulated players.
Widget tests for key screens in Arabic and English.
Automated checks on every push with GitHub Actions.
Phases
Foundation: plan, tools and skills, 3 visual directions for me to choose from, repo, Flutter app shell, three languages with RTL, chosen design system, sign-in, profile.
First playable: game server, multiple-choice questions, 1v1 Duel, private rooms by code. I must be able to play against a friend on two phones.
Battle Royale: 6 players, lives, eliminations, sudden death, spectating, bots, reconnecting.
Questions: all question types, typed-answer matching, admin panel, sample content.
More modes: 3v3, 4-player free-for-all, Challenge mode, Lineup mode.
Progression and social: XP, ranks, seasons, leaderboards, friends, daily challenge, notifications.
Launch: moderation, performance, load testing, privacy, Play Store preparation.

A phase is done when its features work on a real Android phone, tests pass, all text exists in three languages, and Arabic layout has been checked.

Start now: read the brief, write PLAN.md, and give me your blocking questions. Do not write app code yet.
