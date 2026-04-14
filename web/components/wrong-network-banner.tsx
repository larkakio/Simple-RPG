"use client";

import { useConnection } from "wagmi";
import { useSwitchChain } from "wagmi";
import { TARGET_CHAIN_ID } from "@/lib/constants";

export function WrongNetworkBanner() {
  const { chainId, isConnected } = useConnection();
  const { switchChain, isPending } = useSwitchChain();

  if (!isConnected || chainId === TARGET_CHAIN_ID) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/50 bg-amber-950/40 px-3 py-2 text-sm text-amber-100">
      <span>Wrong network — switch to Base for uplink.</span>
      <button
        type="button"
        disabled={isPending}
        onClick={() => switchChain({ chainId: TARGET_CHAIN_ID })}
        className="rounded border border-amber-400/60 px-3 py-1 text-amber-50 hover:bg-amber-500/20"
      >
        {isPending ? "…" : "Switch to Base"}
      </button>
    </div>
  );
}
