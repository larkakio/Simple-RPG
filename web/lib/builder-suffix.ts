import type { Hex } from "viem";
import { Attribution } from "ox/erc8021";

/** Builder code suffix for ERC-8021 attribution (check-in txs). */
export function getBuilderDataSuffix(): Hex | undefined {
  const override = process.env.NEXT_PUBLIC_BUILDER_CODE_SUFFIX;
  if (override && override.startsWith("0x") && override.length > 2) {
    return override as Hex;
  }
  const code = process.env.NEXT_PUBLIC_BUILDER_CODE;
  if (!code || !code.trim()) return undefined;
  return Attribution.toDataSuffix({
    codes: [code.trim()],
  });
}
