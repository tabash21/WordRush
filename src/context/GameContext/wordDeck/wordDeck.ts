import type { WordDeck } from "./types";

const SEED_RANGE = 2 ** 32;

export const createWordDeck = (bank: readonly string[], savedPosition: string | null): WordDeck => {
  // The order of the entries in the bank file can change without changing a saved deck.
  const words = [...new Set(bank)].sort();
  if (words.length === 0) throw new Error("Cannot play an empty word bank");

  const saved = /^(\d+):(\d+)$/.exec(savedPosition ?? "");
  const savedSeed = Number(saved?.[1]);
  const savedIndex = Number(saved?.[2]);
  const hasSavedPosition = savedSeed < SEED_RANGE && savedIndex < words.length;
  const seed = hasSavedPosition ? savedSeed : Math.floor(Math.random() * SEED_RANGE);
  const nextIndex = hasSavedPosition ? savedIndex : 0;

  // Keep the shuffle reproducible so the seed restores the same order on relaunch.
  let randomState = seed;
  for (let index = words.length - 1; index > 0; index -= 1) {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    const swapIndex = Math.floor((randomState / SEED_RANGE) * (index + 1));
    [words[index], words[swapIndex]] = [words[swapIndex], words[index]];
  }

  return { seed, words, currentIndex: nextIndex, nextIndex };
};

export const revealDeckWord = (deck: WordDeck, index: number): WordDeck => ({
  ...deck,
  currentIndex: index,
  nextIndex: Math.max(deck.nextIndex, index + 1),
});

export const getDeckWord = (deck: WordDeck): string =>
  deck.words[deck.currentIndex % deck.words.length];

export const serializeDeckPosition = (deck: WordDeck): string =>
  `${deck.seed}:${deck.nextIndex % deck.words.length}`;
