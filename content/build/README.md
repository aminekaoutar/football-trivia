# Question and line-up build

Text data comes from Wikidata (CC0) and Wikipedia match pages; photos from Wikimedia Commons, free licences only.

1. `wd1.mjs <data>`: starting line-ups from Wikipedia match pages.
2. `wd5.mjs <data>`: players, careers, national teams, stadiums from Wikidata. `wd3.mjs <data>`: winners, hosts, Ballon d'Or.
3. `lic.mjs <data>`: checks each photo's licence. `dl2.mjs <data>` then downloads slowly. Wikimedia may ask it to wait 10 minutes; let it.
4. `swiftc -O face.swift -o face`, then `photos.sh <data> ./face`: crops, line-ups, photo questions, credits, questions.

`face.swift` only finds where a face is in a photo so it can crop. It does not identify anyone; names come from Wikidata.
`names.py` holds the clean club and country names, `runs.py` the hand-written surprise-team questions, `pics_drop.txt` (optional) photos to skip.

Known limits: Wikidata has mistakes (about 1 in 100 career facts in the first review). Moves from 2025 on are left out.
Faulty questions go in `BLOCK` in `questions.py`. Everything is a draft until a person has reviewed it.

`content/data/` holds the text data from the last run (use it as `<data>`); `wd22.mjs` fetched the 2022 African final. Photos are not kept there.

5. `teamphotos.py <folder>` (run last): real team photos before a match, writes `clubs3.js`. Players are placed by shirt number or caption, never by face.
   The folder needs `<id>.jpg` and `meta.json`; a copy of `meta.json` with the photo links is in `content/data/teamphotos.json`.
