import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Target, Heart, Users, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "À propos | ShopConnect",
  description:
    "Découvrez ShopConnect, la marketplace nouvelle génération B2B & B2C avec IA intégrée et paiements sécurisés.",
};

const VALUES = [
  {
    icon: Target,
    title: "Notre mission",
    text: "Connecter vendeurs et acheteurs africains via une plateforme moderne, sûre et intelligente.",
  },
  {
    icon: Heart,
    title: "Nos valeurs",
    text: "Confiance, transparence et excellence dans chaque transaction.",
  },
  {
    icon: Globe,
    title: "Notre vision",
    text: "Devenir la marketplace de référence pour le commerce digital en Afrique de l'Ouest et Centrale.",
  },
];

const STATS = [
  { value: "50K+", label: "Utilisateurs actifs" },
  { value: "5K+", label: "Vendeurs partenaires" },
  { value: "15", label: "Pays couverts" },
  { value: "98%", label: "Satisfaction client" },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <section className="text-center mb-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium px-3 py-1 mb-4">
          <Sparkles className="size-3.5" aria-hidden="true" /> Notre histoire
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Le commerce nouvelle génération, pensé pour l&apos;Afrique
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          ShopConnect est née d&apos;une conviction : le commerce africain
          mérite une plateforme moderne, sécurisée et intelligente, à la hauteur
          de son dynamisme.
        </p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-xl bg-card text-card-foreground border p-6"
          >
            <p className="text-3xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {VALUES.map((v) => (
          <div
            key={v.title}
            className="flex flex-col rounded-xl bg-card text-card-foreground border p-6"
          >
            <v.icon className="size-8 text-primary mb-3" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl bg-primary text-primary-foreground p-8 md:p-12 text-center">
        <Users className="size-12 mx-auto mb-4 opacity-80" aria-hidden="true" />
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Rejoins l&apos;aventure
        </h2>
        <p className="opacity-90 mb-6 max-w-xl mx-auto">
          Que tu sois vendeur ou acheteur, prends part à la révolution du
          commerce digital africain.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="secondary"
            render={<Link href="/register" />}
          >
            Créer un compte
          </Button>
          <Button
            variant="outline"
            className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            render={<Link href="/register/vendor" />}
          >
            Devenir vendeur
          </Button>
        </div>
      </section>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col rounded-xl bg-card text-card-foreground border p-6">
          <Shield className="size-6 text-success mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-2">Sécurité maximale</h3>
          <p className="text-sm text-muted-foreground">
            Paiements chiffrés, KYC vendeurs, modération automatique des
            avis et protection acheteur.
          </p>
        </div>
        <div className="flex flex-col rounded-xl bg-card text-card-foreground border p-6">
          <Sparkles className="size-6 text-primary mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-2">IA intégrée</h3>
          <p className="text-sm text-muted-foreground">
            Recommandations personnalisées, recherche sémantique et
            assistance vendeur grâce à l&apos;intelligence artificielle.
          </p>
        </div>
      </section>
    </div>
  );
}
