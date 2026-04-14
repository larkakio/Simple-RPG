"use client";

import { useCallback, useRef } from "react";
import type { Direction } from "@/lib/game/types";

const MIN_DISTANCE = 28;

function classify(dx: number, dy: number): Direction | null {
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ax < MIN_DISTANCE && ay < MIN_DISTANCE) return null;
  if (ax > ay) return dx > 0 ? "right" : "left";
  return dy > 0 ? "down" : "up";
}

export function useSwipeDirection(onSwipe: (dir: Direction) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }, []);

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      start.current = null;
      const dir = classify(dx, dy);
      if (dir) onSwipe(dir);
    },
    [onSwipe],
  );

  const onPointerCancel = useCallback(() => {
    start.current = null;
  }, []);

  return {
    swipeHandlers: {
      onPointerDown,
      onPointerUp,
      onPointerCancel,
    },
  };
}
