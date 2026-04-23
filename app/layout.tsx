import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArbScan Pro — Crypto Arbitrage Scanner",
  description:
    "Institutional-grade DEX arbitrage scanner. Real-time spread detection across Uniswap, SushiSwap, PancakeSwap and more with Telegram alerts.",
  keywords: ["crypto arbitrage", "DEX scanner", "Uniswap", "DeFi", "spread detection"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
