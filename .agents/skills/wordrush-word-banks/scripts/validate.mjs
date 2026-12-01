import { readFileSync } from "node:fs";

const banks = [
  { file: "eng.json", letters: /\p{Script=Latin}/u, foreign: /[^\p{Script=Latin}\p{Mark}\d '’"-]/u },
  { file: "heb.json", letters: /[א-ת]/u, foreign: /[^א-ת\d '’"׳״־-]/u },
];

const comparisonKey = (word) =>
  word.normalize("NFKD").toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu, "");

for (const { file, letters, foreign } of banks) {
  try {
    const path = new URL(`../../../../src/constants/wordBanks/${file}`, import.meta.url);
    const bank = JSON.parse(readFileSync(path, "utf8"));

    if (!bank || Object.keys(bank).length !== 1 || !Array.isArray(bank.words) || bank.words.length === 0) {
      throw new Error("Expected a single nonempty words array");
    }

    const seen = new Map();
    for (const [index, word] of bank.words.entries()) {
      if (typeof word !== "string" || word !== word.trim() || / {2,}/u.test(word)
        || !letters.test(word) || foreign.test(word)) {
        throw new Error(`Invalid entry at position ${index + 1} (${JSON.stringify(word)})`);
      }

      const key = comparisonKey(word);
      const previous = seen.get(key);
      if (previous !== undefined) {
        throw new Error(`Duplicate entries ${JSON.stringify(previous)} and ${JSON.stringify(word)}`);
      }

      seen.set(key, word);
    }

    console.log(`${file} has ${bank.words.length} unique entries`);
  } catch (error) {
    console.error(`${file} ${error.message}`);
    process.exitCode = 1;
  }
}
