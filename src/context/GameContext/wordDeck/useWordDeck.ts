import { useRef, useState } from "react";
import { Alert, Platform } from "react-native";

import englishBank from "@/constants/wordBanks/eng.json";
import hebrewBank from "@/constants/wordBanks/heb.json";
import { useAppTranslation } from "@/hooks/useAppTranslation";
import { Language } from "@/types/game";
import { readDeckPosition, writeDeckPosition } from "./storage";
import type { WordDeck } from "./types";
import { createWordDeck, getDeckWord, revealDeckWord, serializeDeckPosition } from "./wordDeck";

const wordBanks = {
  [Language.English]: englishBank.words,
  [Language.Hebrew]: hebrewBank.words,
};

interface DeckSession {
  language: Language;
  deck: WordDeck;
  turnActive: boolean;
}

export const useWordDeck = () => {
  const { t } = useAppTranslation();
  const sessionRef = useRef<DeckSession | null>(null);
  const [currentWord, setCurrentWord] = useState("");

  const showStorageError = () => {
    const message = t("common.deck_storage_error");
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert(message);
    }
  };

  const openDeck = (language: Language): boolean => {
    try {
      const deck = createWordDeck(wordBanks[language], readDeckPosition(language));
      sessionRef.current = { language, deck, turnActive: false };
      return true;
    } catch {
      showStorageError();
      return false;
    }
  };

  const revealWordAt = (session: DeckSession, index: number): boolean => {
    const nextDeck = revealDeckWord(session.deck, index);
    if (nextDeck.nextIndex !== session.deck.nextIndex) {
      try {
        writeDeckPosition(session.language, serializeDeckPosition(nextDeck));
      } catch {
        showStorageError();
        return false;
      }
    }

    session.deck = nextDeck;
    setCurrentWord(getDeckWord(nextDeck));
    return true;
  };

  const startDeckTurn = (): boolean => {
    const session = sessionRef.current;
    if (!session || session.turnActive || !revealWordAt(session, session.deck.nextIndex)) return false;
    session.turnActive = true;
    return true;
  };

  const finishDeckTurn = (): boolean => {
    const session = sessionRef.current;
    if (!session?.turnActive) return false;
    session.turnActive = false;
    return true;
  };

  const swipeWord = (isLastWord: boolean): string | null => {
    const session = sessionRef.current;
    if (!session?.turnActive) return null;
    const word = getDeckWord(session.deck);
    return isLastWord || revealWordAt(session, session.deck.currentIndex + 1) ? word : null;
  };

  const undoWord = () => {
    const session = sessionRef.current;
    if (session?.turnActive) revealWordAt(session, session.deck.currentIndex - 1);
  };

  const closeDeck = () => {
    sessionRef.current = null;
  };

  return { currentWord, openDeck, startDeckTurn, finishDeckTurn, swipeWord, undoWord, closeDeck };
};
