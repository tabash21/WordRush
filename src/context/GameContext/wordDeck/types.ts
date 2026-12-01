export interface WordDeck {
  seed: number;
  words: readonly string[];
  currentIndex: number;
  nextIndex: number;
}
