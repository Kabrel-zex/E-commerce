import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Politique de retours | ShopConnect",
  description:
    "Conditions de retour, délais et procédure de remboursement sur ShopConnect.",
};

const STEPS = [
  {
    n: 1,
    title: "Demande de retour",
    text: "Depuis Mon compte → Commandes, sélectionnez l'article et cliquez sur \"Retourner\".",
  },
  {
    n: 2,
    title: "Étiquette de retour",
    text: "Imprimez l'étiquette prépayée envoyée par email et fixez-la sur le colis.",
  },
  {
    n: 3,
    title: "Dépôt en point relais",
    text: "Déposez le colis dans un point partenaire (carte interactive fournie).",
  },
  {
    n: 4,
    title: "Remboursement sous 7 jours",
    text: "Après réception et contrôle du produit, vous êtes remboursé via le mode de paiement initial.",
  },
];

const ELIGIBLE = [
  "Articles neufs avec emballage d'origine",
  "Produit défectueux ou non conforme à la description",
  "Erreur de livraison (mauvais article expédié)",
  "Demande effectuée sous 14 jours après réception",
];

const NOT_ELIGIBLE = [
  "Produits alimentaires, frais ou périssables",
  "Articles d'hygiène et cosmétiques ouverts",
  "Produits personnalisés ou sur mesure",
  "Logiciels téléchargés ou clés numériques",
  "Sous-vêtements et maillots de bain pour des raisons sanitaires",
];

export default function ReturnsPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <header className="text-center mb-12">
        <RotateCcw className="w-12 h-12 mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-bold mb-3">Politique de retours</h1>
        <p className="text-muted-foreground">
          Retours gratuits sous 14 jours, remboursement garanti.
        </p>
      </header>

      <section className="rounded-xl bg-success/10 border border-success/30 mb-10 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="size-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-semibold text-lg mb-1">
              14 jours pour changer d&apos;avis
            </h2>
            <p className="text-sm text-foreground/80">
              Vous disposez de 14 jours calendaires à partir de la réception
              de votre commande pour demander un retour, sans avoir à
              justifier votre décision (sauf produits exclus ci-dessous).
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-5">Procédure en 4 étapes</h2>
        <ol className="space-y-4">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="flex items-start gap-4 card bg-background border border p-5"
            >
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                {step.n}
              </span>
              <div>
                <h3 className="font-semibold mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="rounded-xl bg-card text-card-foreground border p-6">
          <CheckCircle2 className="size-6 text-success mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-3">Produits retournables</h3>
          <ul className="space-y-2">
            {ELIGIBLE.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="size-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border p-6">
          <XCircle className="size-6 text-error mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-3">Non retournables</h3>
          <ul className="space-y-2">
            {NOT_ELIGIBLE.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <XCircle className="size-4 text-error mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-xl bg-warning/10 border border-warning/30 mb-8 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="size-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold mb-1">Produit défectueux ?</p>
            <p className="text-foreground/80">
              En cas de défaut ou de non-conformité, contactez-nous sous 48h.
              Le retour et le remboursement sont entièrement à notre charge,
              avec procédure prioritaire.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center">
        <p className="text-sm text-muted-foreground mb-3">
          Besoin d&apos;aide pour un retour ?
        </p>
        <Button render={<Link href="/contact" />}>
          Contacter le support
        </Button>
      </section>
    </div>
  );
}
