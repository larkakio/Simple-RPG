import type { Direction, EnemyState, GameState, LevelSpec } from "./types";

function cloneLevel(level: LevelSpec): LevelSpec {
  return {
    ...level,
    tiles: level.tiles.map((row) => [...row]),
    enemies: level.enemies.map((e) => ({ ...e })),
  };
}

export function createInitialState(level: LevelSpec): GameState {
  const lv = cloneLevel(level);
  return {
    level: lv,
    player: {
      x: lv.playerStart.x,
      y: lv.playerStart.y,
      hp: lv.playerHp,
      atk: lv.playerAtk,
    },
    enemies: lv.enemies.map((e) => ({ ...e, alive: true })),
    status: "playing",
    message: null,
    turnCount: 0,
  };
}

function tileAt(s: GameState, x: number, y: number) {
  if (x < 0 || y < 0 || x >= s.level.width || y >= s.level.height)
    return "wall" as const;
  return s.level.tiles[y][x];
}

function enemyAt(s: GameState, x: number, y: number): EnemyState | null {
  return s.enemies.find((e) => e.alive && e.x === x && e.y === y) ?? null;
}

function offset(dir: Direction): { dx: number; dy: number } {
  switch (dir) {
    case "up":
      return { dx: 0, dy: -1 };
    case "down":
      return { dx: 0, dy: 1 };
    case "left":
      return { dx: -1, dy: 0 };
    case "right":
      return { dx: 1, dy: 0 };
    default: {
      const _exhaustive: never = dir;
      return _exhaustive;
    }
  }
}

/** Player turn: move or bump-attack; then enemy turns. */
export function applyPlayerMove(
  state: GameState,
  dir: Direction,
): GameState {
  if (state.status !== "playing") return state;

  const { dx, dy } = offset(dir);
  const nx = state.player.x + dx;
  const ny = state.player.y + dy;

  if (tileAt(state, nx, ny) === "wall") {
    return { ...state, message: "Blocked." };
  }

  const target = enemyAt(state, nx, ny);
  let next: GameState = {
    ...state,
    message: null,
    turnCount: state.turnCount + 1,
  };

  if (target) {
    const newHp = target.hp - next.player.atk;
    const killed = newHp <= 0;
    const enemies = next.enemies.map((e) => {
      if (e.id !== target.id || !e.alive) return e;
      if (killed) return { ...e, hp: 0, alive: false };
      return { ...e, hp: newHp };
    });
    let player = next.player;
    if (!killed) {
      player = { ...player, hp: player.hp - target.atk };
    }
    next = { ...next, enemies, player };
  } else {
    next = {
      ...next,
      player: { ...next.player, x: nx, y: ny },
    };
  }

  if (next.player.hp <= 0) {
    return { ...next, status: "lost", message: "Signal lost." };
  }

  next = enemyTurn(next);

  if (next.player.hp <= 0) {
    return { ...next, status: "lost", message: "Signal lost." };
  }

  return checkWin(next);
}

function enemyTurn(state: GameState): GameState {
  let s = state;
  const living = s.enemies.filter((e) => e.alive);
  for (const e of living) {
    s = moveOneEnemy(s, e.id);
    if (s.player.hp <= 0) return s;
  }
  return s;
}

function moveOneEnemy(state: GameState, enemyId: string): GameState {
  const e = state.enemies.find((x) => x.id === enemyId && x.alive);
  if (!e) return state;

  const adx = Math.abs(state.player.x - e.x);
  const ady = Math.abs(state.player.y - e.y);
  if (adx + ady === 1) {
    const player = { ...state.player, hp: state.player.hp - e.atk };
    return { ...state, player, message: "Hostile contact." };
  }

  let nx = e.x;
  let ny = e.y;
  if (Math.abs(state.player.x - e.x) > Math.abs(state.player.y - e.y)) {
    nx += state.player.x > e.x ? 1 : -1;
  } else {
    ny += state.player.y > e.y ? 1 : -1;
  }

  if (tileAt(state, nx, ny) === "wall") return state;
  if (nx === state.player.x && ny === state.player.y) {
    const player = { ...state.player, hp: state.player.hp - e.atk };
    return { ...state, player, message: "Hostile contact." };
  }
  if (enemyAt(state, nx, ny)) return state;

  const enemies = state.enemies.map((en) =>
    en.id === e.id ? { ...en, x: nx, y: ny } : en,
  );
  return { ...state, enemies };
}

function allEnemiesCleared(s: GameState): boolean {
  return s.enemies.every((e) => !e.alive);
}

function checkWin(s: GameState): GameState {
  const onExit =
    s.player.x === s.level.exit.x && s.player.y === s.level.exit.y;
  if (!onExit) return s;
  if (s.level.requireClearEnemies && !allEnemiesCleared(s)) {
    return { ...s, message: "Clear hostiles first." };
  }
  return { ...s, status: "won", message: "Sector cleared." };
}
