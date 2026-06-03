"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  HelpCircle,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Shield,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Faq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const CATEGORIES = [
  { id: "all", label: "Toutes", icon: HelpCircle },
  { id: "commande", label: "Commandes", icon: Package },
  { id: "paiement", label: "Paiement", icon: CreditCard },
  { id: "livraison", label: "Livraison", icon: Truck },
  { id: "retour", label: "Retours", icon: RotateCcw },
  { id: "compte", label: "Compte & sécurité", icon: Shield },
];

const FAQS: Faq[] = [
  {
    id: "1",
    category: "commande",
    question: "Comment passer une commande ?",
    answer:
      "Parcourez le catalogue, ajoutez les produits au panier, puis cliquez sur \"Passer commande\". Renseignez votre adresse, choisissez votre mode de livraison et validez le paiement.",
  },
  {
    id: "2",
    category: "commande",
    question: "Puis-je modifier ou annuler ma commande ?",
    answer:
      "Tant qu'elle n'est pas expédiée, vous pouvez l'annuler depuis Mon compte → Commandes. Au-delà, contactez le vendeur via la messagerie intégrée.",
  },
  {
    id: "3",
    category: "paiement",
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Carte bancaire (Visa, Mastercard), Mobile Money (Orange Money, MTN MoMo, Wave), virement bancaire pour les commandes B2B.",
  },
  {
    id: "4",
    category: "paiement",
    question: "Le paiement est-il sécurisé ?",
    answer:
      "Oui. Toutes les transactions sont chiffrées (TLS 1.3) et traitées par des prestataires certifiés PCI-DSS. Aucune donnée bancaire n'est stockée chez nous.",
  },
  {
    id: "5",
    category: "livraison",
    question: "Quels sont les délais de livraison ?",
    answer:
      "En moyenne 2 à 5 jours ouvrés selon votre zone et le vendeur. Une estimation précise est affichée au checkout.",
  },
  {
    id: "6",
    category: "livraison",
    question: "Suivez-vous mes colis ?",
    answer:
      "Oui. Chaque commande dispose d'un numéro de suivi consultable depuis Mon compte → Commandes → Suivi.",
  },
  {
    id: "7",
    category: "retour",
    question: "Quel est le délai pour retourner un produit ?",
    answer:
      "14 jours après réception, sauf produits exclus (alimentaire, hygiène, produits personnalisés). Consultez notre politique complète.",
  },
  {
    id: "8",
    category: "compte",
    question: "Comment activer la double authentification (2FA) ?",
    answer:
      "Mon compte → Sécurité → 2FA, puis scannez le QR code avec votre application d'authentification (Google Authenticator, Authy).",
  },
  {
    id: "9",
    category: "compte",
    question: "J'ai oublié mon mot de passe.",
    answer:
      "Sur la page de connexion, cliquez sur \"Mot de passe oublié\" et suivez les instructions envoyées par email.",
  },
];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("all");

  const filtered = useMemo(() => {
    return FAQS.filter((f) => {
      const matchCat = activeCat === "all" || f.category === activeCat;
      const matchQ =
        !query ||
        f.question.toLowerCase().includes(query.toLowerCase()) ||
        f.answer.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [query, activeCat]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">Centre d&apos;aide</h1>
        <p className="text-muted-foreground mb-6">
          Trouvez les réponses à vos questions, ou contactez notre support.
        </p>
        <div className="relative max-w-xl mx-auto">
          <Search className="size-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/80" aria-hidden="true" />
          <Input
            type="search"
            placeholder="Rechercher dans l'aide..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12"
          />
        </div>
      </section>

      <section className="flex flex-wrap gap-2 justify-center mb-8">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            size="sm"
            variant={activeCat === cat.id ? "default" : "ghost"}
            onClick={() => setActiveCat(cat.id)}
          >
            <cat.icon className="size-4" aria-hidden="true" />
            {cat.label}
          </Button>
        ))}
      </section>

      <section className="space-y-3 mb-12">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            Aucun résultat. Essayez d&apos;autres mots-clés ou contactez-nous.
          </div>
        ) : (
          filtered.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-xl bg-card text-card-foreground border open:ring-1 open:ring-primary/20"
            >
              <summary className="cursor-pointer list-none p-4 font-medium flex items-center justify-between">
                {faq.question}
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-sm text-foreground/80">{faq.answer}</p>
              </div>
            </details>
          ))
        )}
      </section>

      <section className="rounded-xl bg-primary text-primary-foreground p-8 text-center">
        <MessageCircle className="size-10 mx-auto mb-3 opacity-80" aria-hidden="true" />
        <h2 className="text-xl font-bold mb-2">Vous ne trouvez pas votre réponse ?</h2>
        <p className="opacity-90 mb-5">
          Notre équipe support répond en moins de 24h en semaine.
        </p>
        <Button variant="secondary" render={<Link href="/contact" />}>
          Contacter le support
        </Button>
      </section>
    </div>
  );
}
