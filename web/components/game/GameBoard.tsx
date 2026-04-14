"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Direction, GameState } from "@/lib/game/types";
import { applyPlayerMove, createInitialState } from "@/lib/game/engine";
import type { LevelSpec } from "@/lib/game/types";
import { useSwipeDirection } from "./useSwipeDirection";

type Props = {
  level: LevelSpec;
  onWin: () => void;
  onBack: () => void;
};

export function GameBoard({ level, onWin, onBack }: Props) {
  const [state, setState] = useState<GameState>(() =>
    createInitialState(level),
  );
  const winHandled = useRef(false);

  useEffect(() => {
    setState(createInitialState(level));
    winHandled.current = false;
  }, [level]);

  const handleSwipe = useCallback(
    (dir: Direction) => {
      setState((s) => {
        if (s.status !== "playing") return s;
        return applyPlayerMove(s, dir);
      });
    },
    [],
  );

  const { swipeHandlers } = useSwipeDirection(handleSwipe);

  useEffect(() => {
    if (state.status !== "won" || winHandled.current) return undefined;
    winHandled.current = true;
    const t = window.setTimeout(onWin, 600);
    return () => window.clearTimeout(t);
  }, [state.status, onWin]);

  const cellSize =
    typeof window !== "undefined" && window.innerWidth < 420 ? 44 : 52;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="neon-btn-outline px-3 py-1.5 text-sm"
        >
          ← Hub
        </button>
        <p className="font-[family-name:var(--font-display)] text-sm tracking-wide text-[var(--neon-cyan)]">
          {level.name}
        </p>
      </div>

      <div
        className="relative mx-auto overflow-hidden rounded-lg border-2 border-[var(--neon-magenta)]/50 bg-[#070714] p-2 shadow-[0_0_24px_rgba(255,0,255,0.15)]"
        style={{
          touchAction: "none",
          overscrollBehavior: "none",
          width: level.width * cellSize + 16,
        }}
      >
        <div
          className="pointer-events-auto scanlines absolute inset-0 z-10 opacity-30"
          aria-hidden
        />
        <div
          role="application"
          aria-label="Swipe on the grid to move and fight"
          className="relative z-20 grid gap-px bg-black/40 p-1"
          style={{
            gridTemplateColumns: `repeat(${level.width}, ${cellSize}px)`,
            gridTemplateRows: `repeat(${level.height}, ${cellSize}px)`,
          }}
          {...swipeHandlers}
        >
          {Array.from({ length: level.height }).map((_, y) =>
            Array.from({ length: level.width }).map((__, x) => {
              const tile = level.tiles[y][x];
              const isPlayer = state.player.x === x && state.player.y === y;
              const enemy = state.enemies.find(
                (e) => e.alive && e.x === x && e.y === y,
              );
              const isExit =
                level.exit.x === x &&
                level.exit.y === y &&
                (!level.requireClearEnemies ||
                  state.enemies.every((e) => !e.alive));

              return (
                <div
                  key={`${x}-${y}`}
                  className={[
                    "flex items-center justify-center text-xs font-bold",
                    tile === "wall"
                      ? "bg-[#1a1025] shadow-inner"
                      : "bg-[#0d1522]",
                    isExit && tile === "floor"
                      ? "portal-tile shadow-[inset_0_0_12px_rgba(0,255,200,0.4)]"
                      : "",
                  ].join(" ")}
                  style={{ width: cellSize, height: cellSize }}
                >
                  {tile === "wall" ? (
                    <span className="text-[10px] text-purple-900/80">█</span>
                  ) : isPlayer ? (
                    <span className="player-token text-lg drop-shadow-[0_0_8px_#00fff0]">
                      ◆
                    </span>
                  ) : enemy ? (
                    <span className="text-base text-[var(--neon-magenta)] drop-shadow-[0_0_6px_#ff00aa]">
                      ✦
                    </span>
                  ) : level.exit.x === x && level.exit.y === y ? (
                    <span className="portal-inner text-[var(--neon-lime)]">◎</span>
                  ) : (
                    <span className="opacity-20">·</span>
                  )}
                </div>
              );
            }),
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="rounded border border-cyan-500/30 bg-black/30 px-3 py-2">
          <p className="text-[10px] uppercase tracking-widest text-cyan-300/70">
            Integrity
          </p>
          <p className="font-[family-name:var(--font-display)] text-xl text-cyan-200">
            {state.player.hp}
          </p>
        </div>
        <div className="rounded border border-fuchsia-500/30 bg-black/30 px-3 py-2">
          <p className="text-[10px] uppercase tracking-widest text-fuchsia-300/70">
            Cycle
          </p>
          <p className="font-[family-name:var(--font-display)] text-xl text-fuchsia-200">
            {state.turnCount}
          </p>
        </div>
      </div>

      {state.message ? (
        <p className="text-center text-sm text-amber-300/90">{state.message}</p>
      ) : null}

      {state.status === "lost" ? (
        <button
          type="button"
          className="neon-btn w-full py-3"
          onClick={() => setState(createInitialState(level))}
        >
          Re-run sector
        </button>
      ) : null}

      {state.status === "won" ? (
        <p className="text-center text-[var(--neon-lime)]">
          Uplink complete. Returning…
        </p>
      ) : null}

      <p className="text-center text-[11px] text-slate-500">
        Swipe on the grid — cardinal moves only.
      </p>
    </div>
  );
}
