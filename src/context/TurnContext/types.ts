import type { Animated, GestureResponderHandlers } from "react-native";

export interface TurnSwipe {
  word: string;
  direction: "left" | "right";
  isLastWord: boolean;
}

export interface TurnContextType {
  timeLeft: number;
  turnScore: number;
  swipeHistory: readonly TurnSwipe[];
  pan: Animated.ValueXY;
  panResponderHandlers: GestureResponderHandlers;
  undoSwipe: () => void;
  toggleSwipe: (index: number) => void;
  isLastWordMode: boolean;
  showWinnerModal: boolean;
  finishLastWord: (groupIndex: number | null) => void;
}
