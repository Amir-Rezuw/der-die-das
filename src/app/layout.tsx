import type { ReactNode } from "react";
import type { Metadata } from "next";
import { AppNav } from "@/shared/components/AppNav/AppNav";
import { ConfirmProvider } from "@/shared/components/ConfirmDialog/ConfirmProvider";
import { LiquidBackground } from "@/shared/components/LiquidBackground/LiquidBackground";
import { QueryProvider } from "@/shared/providers/QueryProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "der-die-das",
  description: "Create German noun article courses and practice der, die, das.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <ConfirmProvider>
            <LiquidBackground />
            <AppNav />
            <div className="relative z-10">{children}</div>
          </ConfirmProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
