"use client";

import { useState } from "react";
import { useConnect, useConnection, useDisconnect } from "wagmi";

export function ConnectWallet() {
  const [open, setOpen] = useState(false);
  const { connect, connectors, isPending } = useConnect();
  const { address, isConnected } = useConnection();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded border border-cyan-500/40 bg-black/40 px-2 py-1 font-mono text-[11px] text-cyan-200">
          {address.slice(0, 6)}…{address.slice(-4)}
        </span>
        <button
          type="button"
          onClick={() => disconnect()}
          className="neon-btn-outline px-3 py-1.5 text-xs"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="neon-btn px-4 py-2 text-sm font-semibold"
      >
        Connect wallet
      </button>
      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/60"
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 max-h-[55vh] overflow-auto rounded-t-2xl border border-[var(--neon-cyan)]/40 bg-[#0a0612] p-4 shadow-[0_-8px_40px_rgba(0,255,255,0.12)] md:absolute md:bottom-auto md:left-auto md:right-0 md:top-full md:mt-2 md:max-h-none md:w-72 md:rounded-xl">
            <p className="mb-3 text-xs uppercase tracking-widest text-slate-400">
              Wallets
            </p>
            <ul className="flex flex-col gap-2">
              {connectors.map((c) => (
                <li key={c.uid}>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      connect({ connector: c });
                      setOpen(false);
                    }}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-left text-sm hover:border-cyan-500/50 hover:bg-cyan-500/10 disabled:opacity-40"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </div>
  );
}
