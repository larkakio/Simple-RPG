import { http, createConfig, createStorage, cookieStorage } from "wagmi";
import { base } from "wagmi/chains";
import { injected, baseAccount } from "wagmi/connectors";
import { walletConnect } from "wagmi/connectors";
import { SITE_NAME } from "./constants";

const wcId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
const siteBase =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://localhost:3000";

const connectors = [
  injected(),
  baseAccount({
    appName: SITE_NAME,
  }),
  ...(wcId
    ? [
        walletConnect({
          projectId: wcId,
          showQrModal: true,
          metadata: {
            name: SITE_NAME,
            description: "Swipe grid RPG on Base",
            url: siteBase,
            icons: [`${siteBase.replace(/\/$/, "")}/icon.jpg`],
          },
        }),
      ]
    : []),
];

export const wagmiConfig = createConfig({
  chains: [base],
  connectors,
  storage: createStorage({ storage: cookieStorage }),
  ssr: true,
  transports: {
    [base.id]: http(),
  },
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
