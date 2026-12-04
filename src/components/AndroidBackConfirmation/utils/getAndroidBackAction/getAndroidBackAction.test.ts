import assert from "node:assert/strict";
import { test } from "node:test";

import { GameState } from "@/types/game";

import { getAndroidBackAction } from "./getAndroidBackAction";

test("Home asks to quit the game during every active phase", () => {
  for (const gameState of [GameState.Ready, GameState.Playing, GameState.TurnEnd]) {
    assert.equal(getAndroidBackAction("/", gameState), "quitGame");
  }
});

test("Home asks to exit the app before a game starts or after it ends", () => {
  assert.equal(getAndroidBackAction("/", GameState.Setup), "exitApp");
  assert.equal(getAndroidBackAction("/", GameState.GameOver), "exitApp");
});

test("Settings and Rules always ask to exit the app", () => {
  for (const pathname of ["/settings", "/how-to-play"]) {
    for (const gameState of Object.values(GameState)) {
      assert.equal(getAndroidBackAction(pathname, gameState), "exitApp");
    }
  }
});
