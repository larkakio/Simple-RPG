"use client";

import { useState } from "react";
import { ConnectWallet } from "@/components/connect-wallet";
import { WrongNetworkBanner } from "@/components/wrong-network-banner";
import { DailyCheckIn } from "@/components/daily-check-in";
import { GameBoard } from "@/components/game/GameBoard";
import { useProgress } from "@/hooks/useProgress";
import { getLevel } from "@/lib/levels";
import { SITE_NAME } from "@/lib/constants";

export function GameShell() {
  const { maxUnlocked, unlockNext, ready } = useProgress();
  const [screen, setScreen] = useState<"hub" | "play">("hub");
  const [selectedLevel, setSelectedLevel] = useState(1);

  const level = getLevel(selectedLevel);

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col px-4 pb-10 pt-6">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-fuchsia-400/80">
            Base // neural breach
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-cyan)] via-white to-[var(--neon-magenta)] drop-shadow-[0_0_20px_rgba(0,255,255,0.35)]">
            {SITE_NAME}
          </h1>
          <p className="mt-1 max-w-sm text-sm text-slate-400">
            Swipe the grid. Clear hostiles. Reach the portal.
          </p>
        </div>
        <ConnectWallet />
      </header>

      <WrongNetworkBanner />

      {screen === "hub" ? (
        <>
          <section className="mb-8 grid gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-sm uppercase tracking-widest text-slate-500">
              Sectors
            </h2>
            <div className="grid gap-3">
              {[1, 2].map((id) => {
                const locked = !ready || id > maxUnlocked;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={locked}
                    onClick={() => {
                      setSelectedLevel(id);
                      setScreen("play");
                    }}
                    className={[
                      "group relative overflow-hidden rounded-xl border px-4 py-5 text-left transition",
                      locked
                        ? "cursor-not-allowed border-white/5 bg-white/[0.02] opacity-40"
                        : "border-[var(--neon-magenta)]/40 bg-black/40 hover:border-[var(--neon-cyan)]/60 hover:shadow-[0_0_24px_rgba(255,0,255,0.12)] active-sector-glow",
                    ].join(" ")}
                  >
                    <span className="font-[family-name:var(--font-display)] text-lg text-white">
                      Sector {String(id).padStart(2, "0")}
                    </span>
                    {locked ? (
                      <span className="mt-1 block text-xs text-slate-500">
                        Locked — clear the previous sector first.
                      </span>
                    ) : (
                      <span className="mt-1 block text-xs text-cyan-300/80">
                        Tap to breach
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <DailyCheckIn />
        </>
      ) : level ? (
        <GameBoard
          level={level}
          onBack={() => setScreen("hub")}
          onWin={() => {
            unlockNext(level.id);
            setScreen("hub");
          }}
        />
      ) : null}
    </main>
  );
}
