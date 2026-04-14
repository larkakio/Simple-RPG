import { base } from "wagmi/chains";

export const TARGET_CHAIN = base;
export const TARGET_CHAIN_ID = base.id; // 8453

export const STORAGE_KEY_MAX_LEVEL = "simple-rpg-max-unlocked";

/** Base dashboard app id — also set `NEXT_PUBLIC_BASE_APP_ID` on Vercel */
export const BASE_APP_ID_FALLBACK =
  process.env.NEXT_PUBLIC_BASE_APP_ID ?? "69dde3d498077b0aef404b21";

export const SITE_URL_FALLBACK = "https://simple-rpg-one.vercel.app";

export const SITE_NAME = "Neural Breach";
