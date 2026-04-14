# Simple RPG (Base)

Mobile-first cyberpunk grid RPG with swipe controls, level unlock progression, and a daily on-chain check-in on Base.

## Structure

- **`web/`** — Next.js App Router app (Vercel **Root Directory = `web`**).
- **`contracts/`** — Foundry `CheckIn` contract.

## Web setup

```bash
cd web
cp .env.example .env.local
# Fill NEXT_PUBLIC_* values (contract address after deploy, Base.dev app id, builder code).
npm install
npm run build
```

## Contract

```bash
cd contracts
forge test
```

Deploy instructions: [contracts/README.md](contracts/README.md).

## Production

- Live app: [https://simple-rpg-one.vercel.app](https://simple-rpg-one.vercel.app) (set `NEXT_PUBLIC_SITE_URL` on Vercel to match).

## Verification

- `forge test` in `contracts/`.
- `npm run build` in `web/`.
- Complete Sector 01 in the UI; Sector 02 unlocks.
- After deployment, confirm check-in transactions on Basescan show ERC-8021 attribution suffix when `NEXT_PUBLIC_BUILDER_CODE` is set.
