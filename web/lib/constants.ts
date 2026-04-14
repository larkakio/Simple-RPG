import { base } from "wagmi/chains";

export const TARGET_CHAIN = base;
export const TARGET_CHAIN_ID = base.id; // 8453

export const STORAGE_KEY_MAX_LEVEL = "simple-rpg-max-unlocked";

export const BASE_APP_ID_FALLBACK =
  process.env.NEXT_PUBLIC_BASE_APP_ID ?? "simple-rpg-base-app";

export const SITE_NAME = "Neural Breach";
