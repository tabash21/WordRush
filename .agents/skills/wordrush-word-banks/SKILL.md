---
name: wordrush-word-banks
description: Generate, expand, or audit the English and Hebrew word banks used by WordRush.
---

# WordRush word banks

1. Read `AGENTS.md`, the current bank, and the matching rules in `src/i18n/locales/`. Game language selects `src/constants/wordBanks/eng.json` or `heb.json`. Check the current count and use the requested number of additions or target size. Ask for a count only when the requested scope cannot reasonably be inferred.
2. Generate candidates independently for each requested language. Start with everyday domains that are underrepresented in that bank. Include nouns, actions, descriptions, and short established phrases across a range of difficulty. Use general-audience vocabulary and reserve proper names and brands for a themed deck. Author the entries for WordRush using the [Alias research](../../../docs/word-bank-research.md) as background on clueability.
3. Keep a candidate when a typical player can recognize it and you can give two short, distinct clues in that language. Use definitions, situations, uses, or opposites. Both clues must avoid the answer, its components, its root or stem, and direct translations. Use the clues together to check that the intended answer stands out from competing guesses. Favor recognizable meanings, even for harder entries.
4. Match English sentence case and use standard unpointed spelling and idiomatic phrasing in modern Hebrew. Prefer a base form for each concept, such as a singular noun or a Hebrew verb in the infinitive. Keep customary plurals and fixed phrases where they sound natural. Treat equivalent spellings and inflections as duplicates. Keep related entries when they support different clues and answers.
5. For expansions, append the accepted entries to the existing `words` array. For audits, look for misspellings, effectively interchangeable answers, unclear or unusually narrow entries, proper names, and brands. Report findings for a review-only request. When asked to bring a bank into line, correct clear issues and use one-for-one replacements if keeping the count matters. Keep editorial notes and clues outside the JSON.
6. From the repository root, run `node .agents/skills/wordrush-word-banks/scripts/validate.mjs` to check both banks. Inspect the diff for the requested languages, the intended count change, and any explicitly requested audit corrections. Review candidate quality manually because the script checks structure, scripts, and normalized duplicates. Report counts by language and any editorial issues still open.
