import { GameState } from "@/types/game";

export const getAndroidBackAction = (pathname: string, gameState: GameState) => {
  const isGameInProgress = gameState === GameState.Ready
    || gameState === GameState.Playing
    || gameState === GameState.TurnEnd;

  return pathname === "/" && isGameInProgress ? "quitGame" : "exitApp";
};
