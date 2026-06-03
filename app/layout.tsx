import type { Metadata } from "next";
import { Providers } from "@/components/layout/providers";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: "ShopConnect — Marketplace B2B & B2C",
    template: "%s | ShopConnect",
  },
  description:
    "MarketSphere Pro — Plateforme E-Commerce B2B / B2C avec IA, paiements sécurisés et gestion multi-vendeurs.",
  keywords: ["e-commerce", "marketplace", "B2B", "B2C", "ShopConnect"],
  openGraph: {
    type: "website",
    siteName: "ShopConnect",
    title: "ShopConnect — Marketplace B2B & B2C",
    description: "Plateforme E-Commerce complète avec IA intégrée.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={cn("h-full antialiased", "font-sans", geist.variable)} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
