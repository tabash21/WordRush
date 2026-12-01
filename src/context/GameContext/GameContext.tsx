import { createContext, ReactNode, useContext, useState } from "react";
import { GameSettings, GameState } from "@/types/game";
import { DEFAULT_GAME_SETTINGS } from "./constants";
import { GameContextType } from "./types";
import { useWordDeck } from "./wordDeck/useWordDeck";

export const GameContext = createContext<GameContextType | undefined>(
  undefined,
);

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context)
    throw new Error("useGameContext must be used within GameContext.Provider");
  return context;
};

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider = ({ children }: GameProviderProps) => {
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_GAME_SETTINGS);

  const [gameState, setGameState] = useState<GameState>(GameState.Setup);
  const [groupScores, setGroupScores] = useState<number[]>([]);
  const [currentGroup, setCurrentGroup] = useState(0);
  const [lastWordWinner, setLastWordWinner] = useState<number | null>(null);
  const [isQuitModalVisible, setIsQuitModalVisible] = useState(false);

  const { currentWord, openDeck, startDeckTurn, finishDeckTurn, swipeWord, undoWord, closeDeck } =
    useWordDeck();

  const startGame = () => {
    if (!openDeck(settings.language)) return;
    setGroupScores(new Array(settings.groupCount).fill(0));
    setCurrentGroup(0);
    setLastWordWinner(null);
    setGameState(GameState.Ready);
  };

  const startTurn = () => {
    if (startDeckTurn()) setGameState(GameState.Playing);
  };

  const endTurn = (finalScore: number) => {
    if (!finishDeckTurn()) return;
    setGameState(GameState.TurnEnd);
    setGroupScores((prev) => {
      const newScores = [...prev];
      newScores[currentGroup] += finalScore;
      return newScores;
    });
  };

  const proceedToNextGroup = () => {
    const isRoundEnd = currentGroup === settings.groupCount - 1;
    const maxScore = Math.max(...groupScores);

    if (isRoundEnd && maxScore >= settings.targetPoints) {
      setGameState(GameState.GameOver);
    } else {
      setCurrentGroup((currentGroup + 1) % settings.groupCount);
      setGameState(GameState.Ready);
    }
  };

  const returnToSetup = () => {
    closeDeck();
    setGameState(GameState.Setup);
    setIsQuitModalVisible(false);
  };

  const assignLastWordPoint = (groupIndex: number | null) => {
    setLastWordWinner(groupIndex);
    if (groupIndex !== null) {
      setGroupScores((prev) => {
        const newScores = [...prev];
        newScores[groupIndex] += 1;
        return newScores;
      });
    }
  };

  const updateGroupScore = (diff: number) => {
    setGroupScores((prev) => {
      const newScores = [...prev];
      newScores[currentGroup] += diff;
      return newScores;
    });
  };

  const value: GameContextType = {
    settings,
    setSettings,
    gameState,
    currentGroup,
    groupScores,
    currentWord,
    onStartTurn: startTurn,
    onEndTurn: endTurn,
    onWordSwipe: swipeWord,
    onUndoWord: undoWord,
    onUpdateGroupScore: updateGroupScore,
    onProceedToNextGroup: proceedToNextGroup,
    onReturnToSetup: returnToSetup,
    lastWordWinner,
    assignLastWordPoint,
    onStartGame: startGame,
    isQuitModalVisible,
    setIsQuitModalVisible,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
