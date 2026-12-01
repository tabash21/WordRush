import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import type { Language } from "@/types/game";

const getDeckKey = (language: Language) => `wordrush.deck.v1.${language}`;

export const readDeckPosition = (language: Language): string | null => {
  const key = getDeckKey(language);
  return Platform.OS === "web" ? window.localStorage.getItem(key) : SecureStore.getItem(key);
};

export const writeDeckPosition = (language: Language, position: string): void => {
  const key = getDeckKey(language);
  if (Platform.OS === "web") {
    window.localStorage.setItem(key, position);
  } else {
    SecureStore.setItem(key, position);
  }
};
