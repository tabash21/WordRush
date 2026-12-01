import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { Animated, PanResponder } from "react-native";
import { GameState } from "@/types/game";
import { useGameContext } from "../GameContext";
import type { TurnContextType, TurnSwipe } from "./types";

export const TurnContext = createContext<TurnContextType | undefined>(undefined);

export interface TurnProviderProps {
  children: ReactNode;
}

export const TurnProvider = ({ children }: TurnProviderProps) => {
  const {
    gameState, settings, onEndTurn, onWordSwipe, onUndoWord, onUpdateGroupScore, assignLastWordPoint,
  } = useGameContext();
  const { roundTimer, lastWordForAll } = settings;
  const [turnScore, setTurnScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isLastWordMode, setIsLastWordMode] = useState(false);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [swipeHistory, setSwipeHistory] = useState<readonly TurnSwipe[]>([]);
  const turnScoreRef = useRef(0);
  const swipeHistoryRef = useRef(swipeHistory);
  const turnStatus = useRef<"playing" | "lastWord" | "winner" | "finished">("finished");
  const pan = useRef(new Animated.ValueXY()).current;

  const updateScore = (difference: number) => {
    turnScoreRef.current += difference;
    setTurnScore(turnScoreRef.current);
  };

  const updateHistory = (history: readonly TurnSwipe[]) => {
    swipeHistoryRef.current = history;
    setSwipeHistory(history);
  };

  const finishTurn = () => {
    turnStatus.current = "finished";
    onEndTurn(turnScoreRef.current);
  };
  const finishTurnRef = useRef(finishTurn);
  finishTurnRef.current = finishTurn;

  const handleSwipe = (direction: TurnSwipe["direction"]) => {
    pan.setValue({ x: 0, y: 0 });
    const isLastWord = turnStatus.current === "lastWord";
    if (turnStatus.current !== "playing" && !isLastWord) return;
    const word = onWordSwipe(isLastWord);
    if (word === null) return;

    updateHistory([...swipeHistoryRef.current, { word, direction, isLastWord }]);
    if (direction === "left") updateScore(-1);
    else if (!isLastWord) updateScore(1);

    if (isLastWord) {
      if (direction === "right") {
        turnStatus.current = "winner";
        setShowWinnerModal(true);
      } else {
        finishTurn();
      }
    }
  };

  const handleSwipeRef = useRef(handleSwipe);
  handleSwipeRef.current = handleSwipe;
  const panResponderHandlers = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > 100) handleSwipeRef.current("right");
        else if (gestureState.dx < -100) handleSwipeRef.current("left");
        else Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
    }),
  ).current.panHandlers;

  useEffect(() => {
    if (gameState !== GameState.Ready) return;
    turnStatus.current = "playing";
    turnScoreRef.current = 0;
    swipeHistoryRef.current = [];
    setTurnScore(0);
    setTimeLeft(roundTimer);
    setSwipeHistory(swipeHistoryRef.current);
    pan.setValue({ x: 0, y: 0 });
    setIsLastWordMode(false);
    setShowWinnerModal(false);
  }, [gameState, roundTimer, pan]);

  useEffect(() => {
    if (gameState !== GameState.Playing || timeLeft <= 0) return;
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
      if (timeLeft !== 1) return;
      if (lastWordForAll) {
        turnStatus.current = "lastWord";
        setIsLastWordMode(true);
      } else {
        finishTurnRef.current();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [gameState, timeLeft, lastWordForAll]);

  const undoSwipe = () => {
    const history = swipeHistoryRef.current;
    const lastSwipe = history[history.length - 1];
    if (!lastSwipe || turnStatus.current !== "playing") return;
    onUndoWord();
    updateHistory(history.slice(0, -1));
    updateScore(lastSwipe.direction === "right" ? -1 : 1);
    pan.setValue({ x: 0, y: 0 });
  };

  const toggleSwipe = (index: number) => {
    const history = [...swipeHistoryRef.current];
    const swipe = history[index];
    if (!swipe || swipe.isLastWord) return;
    const direction = swipe.direction === "right" ? "left" : "right";
    history[index] = { ...swipe, direction };
    const difference = direction === "right" ? 2 : -2;
    updateHistory(history);
    updateScore(difference);
    onUpdateGroupScore(difference);
  };

  const finishLastWord = (groupIndex: number | null) => {
    if (turnStatus.current !== "winner") return;
    assignLastWordPoint(groupIndex);
    setShowWinnerModal(false);
    finishTurn();
  };

  return (
    <TurnContext.Provider value={{
      timeLeft, turnScore, swipeHistory, pan, panResponderHandlers, undoSwipe, toggleSwipe,
      isLastWordMode, showWinnerModal, finishLastWord,
    }}>
      {children}
    </TurnContext.Provider>
  );
};

export const useTurnContext = () => {
  const context = useContext(TurnContext);
  if (!context) throw new Error("useTurnContext must be used within TurnProvider");
  return context;
};
