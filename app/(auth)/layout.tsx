import type { Metadata } from "next";
import Link from "next/link";
import { GalleryVerticalEnd, ShieldCheck, Truck, Zap, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Authentification",
};

const features = [
  { icon: ShieldCheck, text: "Paiements sécurisés Stripe & Mobile Money" },
  { icon: Truck, text: "Livraison dans 15+ pays d'Afrique et d'Europe" },
  { icon: Zap, text: "Recommandations personnalisées par IA" },
  { icon: Globe, text: "Marketplace B2B & B2C multi-vendeurs" },
];

/**
 * Auth layout — shadcn login-04 pattern (form on the left, marketing on the right).
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Form column */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            ShopConnect
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>

      {/* Visual column */}
      <div className="bg-muted relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-32 size-[500px] rounded-full bg-white/5" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold leading-tight xl:text-5xl">
              Votre marketplace
              <br />
              <span className="text-white/80">nouvelle génération</span>
            </h1>
            <p className="max-w-md text-lg text-white/70">
              Rejoignez des milliers d&apos;acheteurs et vendeurs sur la
              plateforme e-commerce la plus innovante d&apos;Afrique.
            </p>
            <ul className="space-y-4 pt-2">
              {features.map((f) => (
                <li key={f.text} className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                    <f.icon className="size-4 text-white" />
                  </div>
                  <span className="text-sm text-white/80">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-8 pt-6">
            <div>
              <p className="text-2xl font-bold">25k+</p>
              <p className="text-xs text-white/60">Produits</p>
            </div>
            <div>
              <p className="text-2xl font-bold">5k+</p>
              <p className="text-xs text-white/60">Vendeurs</p>
            </div>
            <div>
              <p className="text-2xl font-bold">15+</p>
              <p className="text-xs text-white/60">Pays</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
