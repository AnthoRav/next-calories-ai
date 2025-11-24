import type { Metadata } from "next";
import { Roboto, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Providers } from "./providers";
import { DialogManagerRenderer } from "@/lib/dialog-manager/dialog-manager-renderer";
import { ServerToaster } from "@/components/server-toast/server-toast.server";
import { Navbar } from "@/components/navbar";

const roboto = Roboto({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calories AI Blueprint",
  description:
    "Production-ready Next.js starter with TanStack Query, shadcn/ui, dialog manager, and server toasts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className={`${roboto.className} ${roboto.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col bg-background">
            <Navbar />
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
        <DialogManagerRenderer />
        <Suspense>
          <ServerToaster />
        </Suspense>
      </body>
    </html>
  );
}
