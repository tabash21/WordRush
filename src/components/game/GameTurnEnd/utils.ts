import type { TurnSwipe } from "@/context/TurnContext/types";

export const getTurnSummary = (swipeHistory: readonly TurnSwipe[]) => {
  const displayEntries = swipeHistory
    .map((swipe, originalIndex) => ({ ...swipe, originalIndex }))
    .filter((swipe) => !swipe.isLastWord);

  const correctWords = displayEntries.filter((swipe) => swipe.direction === "right");
  const failedWords = displayEntries.filter((swipe) => swipe.direction === "left");

  return { correctWords, failedWords };
};
