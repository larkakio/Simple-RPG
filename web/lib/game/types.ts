export type Tile = "floor" | "wall";

export type Direction = "up" | "down" | "left" | "right";

export interface EnemySpec {
  id: string;
  x: number;
  y: number;
  hp: number;
  atk: number;
}

export interface LevelSpec {
  id: number;
  name: string;
  width: number;
  height: number;
  /** row-major: tiles[y][x] */
  tiles: Tile[][];
  playerStart: { x: number; y: number };
  playerHp: number;
  playerAtk: number;
  enemies: EnemySpec[];
  exit: { x: number; y: number };
  /** Win by standing on exit after clearing all enemies */
  requireClearEnemies: boolean;
}

export interface EnemyState extends EnemySpec {
  alive: boolean;
}

export interface GameState {
  level: LevelSpec;
  player: { x: number; y: number; hp: number; atk: number };
  enemies: EnemyState[];
  status: "playing" | "won" | "lost";
  message: string | null;
  turnCount: number;
}
