# Master Hangul

A flashcard drill for learning to read Korean Hangul. Each card shows a letter, syllable or word; type its romanization and press Enter. A miss turns the card red and shows the answer with a short hint. Every run ends with a score and a Try again button that starts over with the current settings; Try again under the answer box restarts mid-run. Repeat until the run is clean.

**Open it:** https://quinscake.github.io/master-hangul/

**On a phone:** open the link, then Share → Add to Home Screen (iPhone) or ⋮ → Install app / Add to Home screen (Android). After the first visit it works offline. Progress is saved on the device.

## Decks

Basic letters (vowels, consonants and double consonants together), combined vowels, the 가–히 syllable chart (140), tense syllables, combined-vowel syllables, final consonants, first words, K-pop words, and a "Missed recently" deck that collects misses from every deck.

**Word decks for the TOPIK.** Words A (900, TOPIK I core) and Words B (2,044, toward TOPIK 3) show an English meaning and you type the Korean word on a Korean keyboard. New words come in frequency order; words you've started and missed come back first, and mastered words return after 1, 3, 9 and 27 days. Words with the same English and part of speech accept each other.

Answers use Revised Romanization (ㅓ = eo, ㅡ = eu, ㅐ = ae, ㅇ alone = ng). ㄱ is g and ㅋ is k, on purpose. Common alternatives such as shi for 시 or kimchi for 김치 are accepted.

## Study notes

The book button at the top opens short study notes, newest first. Korean examples in a note are tappable to hear them. Notes live in `notes.js`; add a new one at the top of `NOTES` (and bump the cache name in `sw.js`).

## Files

- `index.html`: the app
- `vocab.js`: the word decks
- `notes.js`: the study notes
- `manifest.webmanifest`, `icons/`: home-screen install
- `sw.js`: offline cache

## Credits

Word decks: words and levels from 국립국어원 「한국어 학습용 어휘 목록」 (National Institute of Korean Language, Korean learner vocabulary list), KOGL Type 1. English meanings adapted from 국립국어원 「한국어기초사전」 (Korean Learners' Dictionary, krdict.korean.go.kr), CC BY-SA 2.0 KR; `vocab.js` is shared under CC BY-SA 2.0 KR.
