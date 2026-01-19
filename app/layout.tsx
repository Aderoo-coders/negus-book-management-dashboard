import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { TRPCProvider } from "@/lib/trpc/provider";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Book Manager - Your Digital Library",
  description: "Track your reading journey with elegance.",
};

import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";

import { ourFileRouter } from "@/app/api/uploadthing/core";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased min-h-screen bg-background text-foreground`}>
        <NextSSRPlugin
          /**
           * The `extractRouterConfig` will extract the route config from the
           * router, so we don't have to specify it manually.
           */
          routerConfig={extractRouterConfig(ourFileRouter)}
        />
        <TRPCProvider>
          {children}
        </TRPCProvider>
      </body>
    </html>
  );
}
