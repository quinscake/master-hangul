# Master Hangul

A flashcard drill for learning to read Korean Hangul. Letter and syllable cards ask for the romanization; word cards ask for the English meaning. Type it and press Enter. A miss turns the card red and shows the answer with a short hint. Every run ends with a score and a Try again button that starts over with the current settings; Try again under the answer box restarts mid-run. Repeat until the run is clean.

**Open it:** https://quinscake.github.io/master-hangul/

**On a phone:** open the link, then Share → Add to Home Screen (iPhone) or ⋮ → Install app / Add to Home screen (Android). After the first visit it works offline. Progress is saved on the device after every answer.

## Decks

Basic letters (vowels, consonants, double consonants and combined vowels together), the 가–히 syllable chart (140), tense syllables, combined-vowel syllables, final consonants, the TOPIK 1 starters, K-pop words, and a "Missed recently" deck that collects misses from every deck.

**Word decks.** TOPIK 1 starter 1 to 5 (20 words each), K-pop words, Words A (900, TOPIK I core) and Words B (2,044, toward TOPIK 3). The starters are 100 everyday words picked from Words A (no loanwords, greetings, numbers or grammar-only words), one scene per deck: people, my day, school and work, out and about, weekend and feelings. New words come four at a time in groups that go together, each with a short example sentence you can tap to hear. Words that share a scene are easier to learn than category lists (Tinkham 1997, Second Language Research 13(2), 138-163), and pairs that are easy to mix up, such as 비싸다 and 싸다, sit in different decks. They're the same cards as in Words A, so progress counts in both; the list is `VOCAB.starters` in `vocab.js`. A new word shows up with its English meaning, unscored; a few cards later it comes back without it and you type what it means; a right answer stays on the card with its reading (Revised Romanization, sound changes included) and meaning until you press Enter. Any listed meaning counts, and "Close enough? Count it right" covers a synonym that isn't listed. Settings → Word cards flips this to English on the card and the Korean typed on a Korean keyboard; both directions share one progress record. Other new words come in frequency order, after the starters; words you've started and missed come back first, and mastered words return after 1, 3, 9 and 27 days. When you type the Korean, words with the same English and part of speech accept each other.

Answers use Revised Romanization (ㅓ = eo, ㅡ = eu, ㅐ = ae, ㅇ alone = ng). ㄱ is g and ㅋ is k, on purpose. Common alternatives such as shi for 시 or kimchi for 김치 are accepted.

## Study: stages and notes

The book button at the top opens the Study panel:

- **Stages** from Hangul to TOPIK 3 (plus an optional TOPIK 4 stage). Each stage lists what to study, the app decks it uses with live mastery counts, a Drill button for those decks, and a "done when" test. Mark a stage done to move to the next; the current stage is saved on the device.
- **Notes**, newest first. Korean examples in a note are tappable to hear them.

Stages and notes live in `notes.js` (`STAGES` and `NOTES`). The offline cache fetches the page and its scripts fresh whenever there's a connection, so changes show on the next open.

## Hosting

Served by GitHub Pages straight from the `main` branch, root folder, like Polaris: Settings → Pages → Deploy from a branch → `main` / `(root)`. Every push to `main` goes live in about a minute.

## Files

- `index.html`: the app
- `vocab.js`: the word decks
- `notes.js`: the study notes
- `manifest.webmanifest`, `icons/`: home-screen install
- `sw.js`: offline cache

## Credits

Word decks: words and levels from 국립국어원 「한국어 학습용 어휘 목록」 (National Institute of Korean Language, Korean learner vocabulary list), KOGL Type 1. English meanings adapted from 국립국어원 「한국어기초사전」 (Korean Learners' Dictionary, krdict.korean.go.kr), CC BY-SA 2.0 KR; `vocab.js` is shared under CC BY-SA 2.0 KR.
