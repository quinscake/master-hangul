# Master Hangul

A flashcard drill for learning to read Korean Hangul. Letter and syllable cards ask for the romanization; word cards ask for the English meaning. Type it and press Enter. A miss turns the card red and shows the answer with a short hint. Every run ends with a score and a Try again button that starts over with the current settings; Try again under the answer box restarts mid-run. Repeat until the run is clean.

**Open it:** https://quinscake.github.io/master-hangul/

**On a phone:** open the link, then Share → Add to Home Screen (iPhone) or ⋮ → Install app / Add to Home screen (Android). After the first visit it works offline. Progress is saved on the device after every answer.

## Decks

Settings lists the decks in groups; tap a group to open it.

- **Hangul basics:** Basic letters (vowels, consonants, double consonants and combined vowels together), the 가–히 syllable chart (140), tense syllables, combined-vowel syllables, final consonants.
- **TOPIK 1:** 45 decks of 20 words. Starters 1 to 5 come first (100 everyday words, one scene per deck, each word with a short example sentence you can tap to hear), then sets 6 to 45.
- **TOPIK 2:** 43 decks of 20 words.
- **TOPIK 3:** 59 decks of 20 words.
- **Extras:** K-pop words, and "Missed recently", which collects misses from every deck.

**Next deck.** Get 18 of 20 right (90% of any run) and the results page offers the next deck in the same group. It never jumps to another group. Every card in the deck has to have come up at least once, except on the syllable charts, which only recombine letters you know.

**Review mix.** Each TOPIK group ends with a mix of all its words: missed and due words first, then new ones. Mastered words return after 1, 3, 9 and 27 days. The mix holds the same cards as the decks, so progress counts in both.

**How words are grouped.** Each deck is a topic, in groups of four that go together. Words that share a scene are easier to learn than category lists (Tinkham 1997, Second Language Research 13(2), 138-163), and in the starters, pairs that are easy to mix up, such as 비싸다 and 싸다, sit in different decks.

**How the levels are split.** TOPIK's own word list (2015) doesn't go level by level. It marks words beginner (levels 1 and 2) or intermediate (level 3 and up), so the decks combine it with the National Institute's lists.

- TOPIK 1 is list A of the National Institute's learner list, its 900 most basic words.
- TOPIK 2 is every other beginner word in list B, counting verbs and adjectives whose noun is marked beginner (입원하다 from 입원), plus 28 close relatives to fill the last decks: 860 words.
- TOPIK 3 is the rest of list B, mostly words marked intermediate: 1,180 words.

Four filler words from list B (무어, 땜, 으응, 하하) are left out so every deck has exactly 20. The starters are `VOCAB.starters` and the other decks `VOCAB.sets` in `vocab.js`.

**TOPIK 1 cards: a picture and the word.** You see a simple picture with the Korean word and type how it's read. When you're right, the real reading flashes with the meaning (Revised Romanization, sound changes included), then the next card comes by itself. Spelling it letter by letter or by the tense sound counts too (gati for 같이, issda or itta for 있다); the flash then shows the difference and stays longer. The starters' example sentences show after a miss. All 900 pictures are in `pics.js`.

**Other word cards.** A new word shows up with its English meaning, unscored; a few cards later it comes back without it and you type what it means. A right answer stays on the card with its reading and meaning until you press Enter. Any listed meaning counts, and so do common synonyms and digits (bike, math, 7; `VOCAB.ok` in `vocab.js`). "Close enough? Count it right" covers anything else. Settings → Word cards flips every word deck, TOPIK 1 included, to English on the card and the Korean typed on a Korean keyboard; both directions share one progress record. When you type the Korean, words with the same first meaning and part of speech accept each other.

Answers use Revised Romanization (ㅓ = eo, ㅡ = eu, ㅐ = ae, ㅇ alone = ng). ㄱ is g and ㅋ is k, on purpose. Common alternatives such as shi for 시 or kimchi for 김치 are accepted.

## Study: stages and notes

The book button at the top opens the Study panel:

- **Stages** from Hangul to TOPIK 3 (plus an optional TOPIK 4 stage). Each stage lists what to study, the app decks it uses with live mastery counts, a button that starts them (word stages carry on at the first deck you haven't seen), and a "done when" test. Mark a stage done to move to the next; the current stage is saved on the device.
- **Notes**, newest first. Korean examples in a note are tappable to hear them.

Stages and notes live in `notes.js` (`STAGES` and `NOTES`). The offline cache fetches the page and its scripts fresh whenever there's a connection, so changes show on the next open.

## Hosting

Served by GitHub Pages straight from the `main` branch, root folder, like Polaris: Settings → Pages → Deploy from a branch → `main` / `(root)`. Every push to `main` goes live in about a minute.

## Files

- `index.html`: the app
- `vocab.js`: the word decks
- `pics.js`: the TOPIK 1 pictures
- `notes.js`: the study notes
- `manifest.webmanifest`, `icons/`: home-screen install
- `sw.js`: offline cache

## Credits

Word decks: words and lists A and B from 국립국어원 「한국어 학습용 어휘 목록」 (National Institute of Korean Language, Korean learner vocabulary list), KOGL Type 1. TOPIK levels: TOPIK vocabulary list (토픽 어휘 목록, 2015, topik.go.kr), looked up through [julienshim/combined_korean_vocabulary_list](https://github.com/julienshim/combined_korean_vocabulary_list). English meanings adapted from 국립국어원 「한국어기초사전」 (Korean Learners' Dictionary, krdict.korean.go.kr), CC BY-SA 2.0 KR; `vocab.js` is shared under CC BY-SA 2.0 KR.

Pictures (`pics.js`): [Mulberry Symbols](https://mulberrysymbols.org) © Steve Lee, and [OpenMoji](https://openmoji.org), both [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), simplified and combined, plus drawings made for this app. `pics.js` is shared under CC BY-SA 4.0.
