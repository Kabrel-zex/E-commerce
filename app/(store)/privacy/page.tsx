import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, Eye, Server, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Politique de confidentialité | ShopConnect",
  description:
    "Comment ShopConnect collecte, utilise et protège vos données personnelles.",
};

const PRINCIPLES = [
  {
    icon: Shield,
    title: "Sécurité par défaut",
    text: "Chiffrement TLS 1.3, mots de passe hachés avec bcrypt, données sensibles isolées.",
  },
  {
    icon: Eye,
    title: "Transparence",
    text: "Vous savez à tout moment quelles données nous traitons et pourquoi.",
  },
  {
    icon: UserCheck,
    title: "Vos droits respectés",
    text: "Accès, rectification, suppression : exercez vos droits en 1 clic depuis votre compte.",
  },
  {
    icon: Database,
    title: "Minimisation",
    text: "Nous collectons uniquement les données nécessaires à la fourniture du service.",
  },
];

const SECTIONS = [
  {
    id: "collecte",
    title: "1. Données collectées",
    body: `Nous collectons : (i) les données d'identification (nom, email, téléphone), (ii) les données de connexion (IP, user-agent), (iii) les données de transaction (commandes, paiements via prestataires certifiés), (iv) les préférences (langue, devise, favoris) et (v) les données de navigation (cookies, voir Politique cookies).`,
  },
  {
    id: "finalites",
    title: "2. Finalités du traitement",
    body: `Vos données sont utilisées pour : exécuter les commandes, gérer votre compte, prévenir la fraude, vous proposer des recommandations personnalisées, vous envoyer des communications transactionnelles et — uniquement avec votre consentement — des communications marketing.`,
  },
  {
    id: "base-legale",
    title: "3. Base légale",
    body: `Les traitements reposent sur : (a) l'exécution du contrat (gestion de votre compte et commandes), (b) le consentement (newsletters, cookies non essentiels), (c) l'intérêt légitime (sécurité, prévention de la fraude) et (d) les obligations légales (facturation, conservation comptable).`,
  },
  {
    id: "destinataires",
    title: "4. Destinataires",
    body: `Vos données sont accessibles à : nos équipes habilitées, les vendeurs (uniquement adresse de livraison et nom pour les commandes), nos sous-traitants (hébergement, paiement, livraison, antifraude) liés par des accords de confidentialité. Aucune donnée n'est vendue à des tiers.`,
  },
  {
    id: "duree",
    title: "5. Durée de conservation",
    body: `Compte actif : pendant toute la durée d'utilisation, puis 3 ans après la dernière connexion. Données de transaction : 10 ans pour respecter les obligations comptables. Cookies : selon les durées indiquées dans la Politique cookies (maximum 13 mois).`,
  },
  {
    id: "transferts",
    title: "6. Transferts hors UE",
    body: `Certains de nos sous-traitants peuvent être situés hors de l'UE/CEDEAO. Ces transferts sont encadrés par des clauses contractuelles types et des mesures de sécurité renforcées (chiffrement, anonymisation).`,
  },
  {
    id: "droits",
    title: "7. Vos droits",
    body: `Vous disposez des droits : d'accès, de rectification, d'effacement, de limitation, d'opposition, de portabilité et de retrait du consentement. Exercez-les depuis Mon compte → Sécurité → Confidentialité, ou par email à privacy@shopconnect.com.`,
  },
  {
    id: "cnil",
    title: "8. Réclamation",
    body: `Vous pouvez introduire une réclamation auprès de la Commission de protection des données personnelles (CDP) du Sénégal, ou auprès de l'autorité de protection compétente dans votre pays de résidence.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <Lock className="w-8 h-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">
            Politique de confidentialité
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Dernière mise à jour : 1er janvier 2026
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {PRINCIPLES.map((p) => (
          <div
            key={p.title}
            className="rounded-xl bg-card text-card-foreground border p-5"
          >
            <p.icon className="size-6 text-primary mb-2" aria-hidden="true" />
            <h3 className="font-semibold mb-1">{p.title}</h3>
            <p className="text-sm text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </section>

      <article className="space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-20">
            <h2 className="text-xl font-bold mb-3">{s.title}</h2>
            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
              {s.body}
            </p>
          </section>
        ))}
      </article>

      <section className="mt-12 rounded-xl bg-primary/5 border border-primary/20 p-6">
        <div className="flex items-start gap-3">
          <Mail className="size-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-semibold mb-2">Contact DPO</h3>
            <p className="text-sm text-foreground/80 mb-3">
              Pour toute question relative à vos données personnelles ou pour
              exercer vos droits :
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="sm" render={<a href="mailto:privacy@shopconnect.com" />}>
                privacy@shopconnect.com
              </Button>
              <Button size="sm" variant="outline" render={<Link href="/contact" />}>
                Formulaire de contact
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
