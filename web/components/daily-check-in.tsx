"use client";

import { useConnection, useReadContract, useSwitchChain, useWriteContract } from "wagmi";
import { checkInAbi } from "@/lib/abi/checkIn";
import { getBuilderDataSuffix } from "@/lib/builder-suffix";
import { TARGET_CHAIN_ID } from "@/lib/constants";
import type { Address } from "viem";

function contractAddress(): Address | undefined {
  const raw = process.env.NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS;
  if (!raw || !raw.startsWith("0x") || raw.length !== 42) return undefined;
  return raw as Address;
}

export function DailyCheckIn() {
  const { address, isConnected, chainId } = useConnection();
  const { switchChainAsync } = useSwitchChain();
  const { writeContractAsync, isPending: isWritePending } = useWriteContract();

  const ca = contractAddress();

  const { data: dayIndex, isFetched: dayFetched } = useReadContract({
    address: ca,
    abi: checkInAbi,
    functionName: "currentDayIndex",
    query: { enabled: Boolean(ca) },
  });

  const { data: lastP1 } = useReadContract({
    address: ca,
    abi: checkInAbi,
    functionName: "lastCheckDayPlusOne",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(ca && address) },
  });

  const { data: streak } = useReadContract({
    address: ca,
    abi: checkInAbi,
    functionName: "streakDays",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(ca && address) },
  });

  const alreadyToday =
    dayFetched &&
    dayIndex !== undefined &&
    lastP1 !== undefined &&
    lastP1 !== 0n &&
    lastP1 - 1n === dayIndex;

  async function onCheckIn() {
    if (!ca || !address) return;
    if (chainId !== TARGET_CHAIN_ID) {
      await switchChainAsync({ chainId: TARGET_CHAIN_ID });
    }
    const suffix = getBuilderDataSuffix();
    await writeContractAsync({
      address: ca,
      abi: checkInAbi,
      functionName: "checkIn",
      value: 0n,
      ...(suffix ? { dataSuffix: suffix } : {}),
    });
  }

  if (!ca) {
    return (
      <div className="rounded-lg border border-white/10 bg-black/30 p-4 text-sm text-slate-400">
        Daily uplink unavailable — set{" "}
        <code className="text-cyan-400">NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS</code>{" "}
        after deployment.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--neon-lime)]/30 bg-gradient-to-br from-black/50 to-emerald-950/20 p-4">
      <p className="font-[family-name:var(--font-display)] text-lg text-[var(--neon-lime)]">
        Daily uplink
      </p>
      <p className="mt-1 text-xs text-slate-400">
        One on-chain check-in per UTC day. Gas only — no ETH sent to the contract.
      </p>
      {isConnected && streak !== undefined ? (
        <p className="mt-2 text-sm text-cyan-200">
          Streak: <span className="font-mono">{streak.toString()}</span> day(s)
        </p>
      ) : null}
      <button
        type="button"
        disabled={!isConnected || !address || alreadyToday || isWritePending}
        onClick={() => void onCheckIn()}
        className="neon-btn mt-4 w-full py-3 text-sm disabled:opacity-40"
      >
        {alreadyToday
          ? "Already linked today"
          : isWritePending
            ? "Signing…"
            : "Check in on Base"}
      </button>
      {isConnected && chainId !== TARGET_CHAIN_ID ? (
        <p className="mt-2 text-xs text-amber-300/90">
          You will be prompted to switch to Base before signing.
        </p>
      ) : null}
    </div>
  );
}
