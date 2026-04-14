import type { Metadata } from "next";
import { Orbitron, DM_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import {
  BASE_APP_ID_FALLBACK,
  SITE_NAME,
  SITE_URL_FALLBACK,
} from "@/lib/constants";

const display = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "900"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL_FALLBACK;
const appId = process.env.NEXT_PUBLIC_BASE_APP_ID ?? BASE_APP_ID_FALLBACK;

export const metadata: Metadata = {
  title: `${SITE_NAME} — grid RPG on Base`,
  description:
    "Swipe-based neural sector breach. Play on Base with wallet connect and daily uplink.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: SITE_NAME,
    description: "Cyberpunk swipe grid RPG on Base",
    images: [{ url: "/og-thumbnail.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="base:app_id" content={appId} />
      </head>
      <body
        className={`${display.variable} ${body.variable} relative z-10 antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
