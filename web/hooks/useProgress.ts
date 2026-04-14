"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEY_MAX_LEVEL } from "@/lib/constants";

const DEFAULT_MAX = 1;

function readStored(): number {
  if (typeof window === "undefined") return DEFAULT_MAX;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MAX_LEVEL);
    const n = raw ? parseInt(raw, 10) : NaN;
    if (!Number.isFinite(n) || n < 1) return DEFAULT_MAX;
    return Math.min(n, 99);
  } catch {
    return DEFAULT_MAX;
  }
}

export function useProgress() {
  const [maxUnlocked, setMaxUnlocked] = useState(DEFAULT_MAX);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMaxUnlocked(readStored());
    setReady(true);
  }, []);

  const unlockNext = useCallback((completedLevelId: number) => {
    setMaxUnlocked((prev) => {
      const next = Math.max(prev, completedLevelId + 1);
      try {
        localStorage.setItem(STORAGE_KEY_MAX_LEVEL, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { maxUnlocked, unlockNext, ready };
}
