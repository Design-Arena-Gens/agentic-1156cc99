import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accrue Flow - Private Equity Liquidity Intelligence",
  description: "AI-powered capital call management and cash flow optimization for ultra-high-net-worth investors",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-vault-900 text-white">{children}</body>
    </html>
  );
}
