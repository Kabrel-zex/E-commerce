import type { Metadata } from "next";
import Link from "next/link";
import { Check, Sparkles, Crown, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tarifs vendeurs | ShopConnect",
  description:
    "Découvrez les formules ShopConnect pour vendeurs : Starter, Pro et Enterprise.",
};

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  icon: typeof Sparkles;
  highlighted?: boolean;
  features: string[];
  cta: string;
  ctaHref: string;
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "0",
    period: "FCFA / mois",
    description: "Idéal pour démarrer votre boutique.",
    icon: Sparkles,
    features: [
      "Jusqu'à 50 produits",
      "Commission 8% par vente",
      "Paiement Mobile Money + Carte",
      "Support email standard",
      "Analytics de base",
    ],
    cta: "Commencer gratuitement",
    ctaHref: "/register/vendor",
  },
  {
    id: "pro",
    name: "Pro",
    price: "15 000",
    period: "FCFA / mois",
    description: "Pour les vendeurs en croissance.",
    icon: Crown,
    highlighted: true,
    features: [
      "Produits illimités",
      "Commission 5% par vente",
      "IA pricing & recommandations",
      "Support prioritaire (chat)",
      "Analytics avancés + export CSV",
      "Promotions & codes promo",
      "API et webhooks",
    ],
    cta: "Essai gratuit 14 jours",
    ctaHref: "/register/vendor?plan=pro",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Sur devis",
    period: "",
    description: "Pour les grandes marques et distributeurs.",
    icon: Building2,
    features: [
      "Tout du plan Pro",
      "Commission négociable (dès 2%)",
      "Account Manager dédié",
      "SLA 99,9% + support 24/7",
      "Intégrations ERP / SAP",
      "Multi-boutiques (jusqu'à 50)",
      "Onboarding personnalisé",
    ],
    cta: "Contacter le commercial",
    ctaHref: "/contact?subject=enterprise",
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Des tarifs simples, transparents
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Commencez gratuitement, évoluez quand votre business décolle. Pas de
          frais cachés, pas d&apos;engagement.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={
              plan.highlighted
                ? "rounded-xl bg-primary text-primary-foreground shadow-xl scale-105 md:-translate-y-2 flex flex-col p-6"
                : "rounded-xl bg-card text-card-foreground border flex flex-col p-6"
            }
          >
            {plan.highlighted && (
              <span className="inline-flex self-start rounded bg-secondary text-secondary-foreground text-xs font-medium px-2 py-0.5 mb-2">
                Populaire
              </span>
            )}
            <div className="flex items-center gap-2 mb-2">
              <plan.icon className="size-6" aria-hidden="true" />
              <h2 className="text-2xl font-bold">{plan.name}</h2>
            </div>
            <p
              className={
                plan.highlighted
                  ? "text-sm opacity-90 mb-4"
                  : "text-sm text-muted-foreground mb-4"
              }
            >
              {plan.description}
            </p>
            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              {plan.period && (
                <span
                  className={
                    plan.highlighted
                      ? "text-sm opacity-80 ml-2"
                      : "text-sm text-muted-foreground ml-2"
                  }
                >
                  {plan.period}
                </span>
              )}
            </div>
            <ul className="space-y-2.5 mb-6 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              variant={plan.highlighted ? "secondary" : "default"}
              className="w-full"
              render={<Link href={plan.ctaHref} />}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </section>

      <section className="text-center bg-muted/50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-2">Questions sur nos tarifs ?</h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          Notre équipe commerciale répond à toutes vos questions et peut
          adapter une offre sur mesure.
        </p>
        <Button variant="outline" render={<Link href="/contact" />}>
          Parler à un expert
        </Button>
      </section>
    </div>
  );
}
