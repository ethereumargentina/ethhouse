import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ethereum House Buenos Aires | Work for Ethereum in Buenos Aires",
  description:
    "Open, community-run co-working and event space for Ethereum contributors in Buenos Aires. October - November 2025.",
  generator: "v0.app",
  openGraph: {
    title: "Ethereum House Buenos Aires",
    description:
      "Work for Ethereum in Buenos Aires. Open, community-run space for contributors and teams.",
    url: "https://ethereumhouse.ba",
    siteName: "Ethereum House Buenos Aires",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Ethereum House Buenos Aires",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethereum House Buenos Aires",
    description:
      "Work for Ethereum in Buenos Aires. Open, community-run space for contributors and teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased selection:bg-primary/20",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
