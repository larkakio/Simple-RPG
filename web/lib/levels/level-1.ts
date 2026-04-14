import type { LevelSpec } from "../game/types";

const W = "wall" as const;
const F = "floor" as const;

export const level1: LevelSpec = {
  id: 1,
  name: "Sector 01 — Tutorial",
  width: 6,
  height: 6,
  tiles: [
    [W, W, W, W, W, W],
    [W, F, F, F, F, W],
    [W, F, W, F, F, W],
    [W, F, F, F, F, W],
    [W, F, F, F, F, W],
    [W, W, W, W, W, W],
  ],
  playerStart: { x: 1, y: 1 },
  playerHp: 6,
  playerAtk: 2,
  enemies: [
    { id: "e1", x: 3, y: 3, hp: 3, atk: 1 },
    { id: "e2", x: 4, y: 2, hp: 2, atk: 1 },
  ],
  exit: { x: 4, y: 4 },
  requireClearEnemies: true,
};
