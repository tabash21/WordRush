import type { GameSettings, GameState } from "@/types/game";

export interface GameContextType {
  settings: GameSettings;
  gameState: GameState;
  currentGroup: number;
  groupScores: number[];
  currentWord: string;
  setSettings: (settings: GameSettings | ((prev: GameSettings) => GameSettings)) => void;
  onEndTurn: (finalScore: number) => void;
  onWordSwipe: (isLastWord: boolean) => string | null;
  onUndoWord: () => void;
  onUpdateGroupScore: (diff: number) => void;
  onStartGame: () => void;
  onStartTurn: () => void;
  onProceedToNextGroup: () => void;
  onReturnToSetup: () => void;
  lastWordWinner: number | null;
  assignLastWordPoint: (groupIndex: number | null) => void;
  isQuitModalVisible: boolean;
  setIsQuitModalVisible: (visible: boolean) => void;
}
