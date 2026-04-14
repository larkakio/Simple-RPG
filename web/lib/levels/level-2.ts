import type { LevelSpec } from "../game/types";

const W = "wall" as const;
const F = "floor" as const;

export const level2: LevelSpec = {
  id: 2,
  name: "Sector 02 — Deep lattice",
  width: 8,
  height: 8,
  tiles: [
    [W, W, W, W, W, W, W, W],
    [W, F, F, F, W, F, F, W],
    [W, F, W, F, F, F, F, W],
    [W, F, F, F, W, F, F, W],
    [W, F, W, F, F, F, W, W],
    [W, F, F, F, F, F, F, W],
    [W, F, F, W, F, F, F, W],
    [W, W, W, W, W, W, W, W],
  ],
  playerStart: { x: 1, y: 1 },
  playerHp: 8,
  playerAtk: 2,
  enemies: [
    { id: "e1", x: 5, y: 2, hp: 4, atk: 1 },
    { id: "e2", x: 6, y: 5, hp: 3, atk: 2 },
    { id: "e3", x: 3, y: 6, hp: 3, atk: 1 },
  ],
  exit: { x: 6, y: 6 },
  requireClearEnemies: true,
};
