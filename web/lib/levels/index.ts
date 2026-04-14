import { level1 } from "./level-1";
import { level2 } from "./level-2";
import type { LevelSpec } from "../game/types";

export const LEVELS: LevelSpec[] = [level1, level2];

export function getLevel(id: number): LevelSpec | undefined {
  return LEVELS.find((l) => l.id === id);
}
