import assert from "node:assert/strict";
import { test } from "node:test";

import englishBank from "../../../constants/wordBanks/eng.json";
import hebrewBank from "../../../constants/wordBanks/heb.json";
import { createWordDeck, getDeckWord, revealDeckWord, serializeDeckPosition } from "./wordDeck";

for (const [language, bank] of [["English", englishBank], ["Hebrew", hebrewBank]] as const) {
  test(`${language} deals every word before repeating, even after restoring progress`, () => {
    let deck = createWordDeck(bank.words, "1234:0");
    const order: string[] = [];

    for (let index = 0; index < bank.words.length * 2; index += 1) {
      deck = revealDeckWord(deck, deck.nextIndex);
      order.push(getDeckWord(deck));

      if (index === 199 || index === bank.words.length - 1) {
        deck = createWordDeck(bank.words, serializeDeckPosition(deck));
      }
    }

    const firstCycle = order.slice(0, bank.words.length);
    assert.equal(new Set(firstCycle).size, bank.words.length);
    assert.deepEqual(new Set(firstCycle), new Set(bank.words));
    assert.deepEqual(order.slice(bank.words.length), firstCycle);
  });
}

test("undo after wrapping leaves the next unseen card unchanged", () => {
  const bank = ["one", "two", "three"];
  const lastCard = revealDeckWord(createWordDeck(bank, "7:2"), 2);
  const firstCard = revealDeckWord(lastCard, lastCard.nextIndex);
  const undone = revealDeckWord(firstCard, firstCard.currentIndex - 1);

  assert.equal(getDeckWord(undone), getDeckWord(lastCard));
  assert.equal(serializeDeckPosition(undone), serializeDeckPosition(firstCard));
  const nextTurn = revealDeckWord(undone, undone.nextIndex);
  assert.equal(getDeckWord(nextTurn), firstCard.words[1]);
});

test("a newly revealed card counts even when the player leaves without swiping", () => {
  const bank = ["one", "two", "three"];
  const beforeTurn = createWordDeck(bank, "7:0");
  const shown = revealDeckWord(beforeTurn, beforeTurn.nextIndex);
  const restored = createWordDeck(bank, serializeDeckPosition(shown));

  assert.equal(restored.nextIndex, 1);
  assert.notEqual(getDeckWord(restored), getDeckWord(shown));
});
