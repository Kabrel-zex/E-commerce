import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, Mail, Newspaper } from "lucide-react";

export const metadata: Metadata = {
  title: "Presse | ShopConnect",
  description:
    "Espace presse ShopConnect : communiqués, kit média et contacts pour journalistes.",
};

interface PressRelease {
  date: string;
  title: string;
  excerpt: string;
  href: string;
}

const RELEASES: PressRelease[] = [
  {
    date: "2026-03-15",
    title: "ShopConnect lève 12 M€ pour accélérer son expansion africaine",
    excerpt:
      "La marketplace B2B/B2C dirigée par IA boucle sa série A pour s'implanter dans 10 nouveaux pays.",
    href: "/press/serie-a-2026",
  },
  {
    date: "2026-01-20",
    title: "Lancement de la facturation B2B intégrée",
    excerpt:
      "ShopConnect introduit la gestion automatisée des factures pour les entreprises.",
    href: "/press/lancement-b2b-2026",
  },
  {
    date: "2025-11-10",
    title: "Partenariat stratégique avec 3 grandes banques ouest-africaines",
    excerpt:
      "Paiements instantanés et microcrédit pour 50 000 vendeurs sur ShopConnect.",
    href: "/press/partenariat-banques-2025",
  },
];

export default function PressPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <section className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium px-3 py-1 mb-4">
          <Newspaper className="size-3.5" aria-hidden="true" /> Espace presse
        </span>
        <h1 className="text-4xl font-bold mb-3">Salle de presse</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Communiqués, ressources médias et contact journalistes.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        <a
          href="/press/kit-media.zip"
          download
          className="rounded-xl bg-card text-card-foreground border hover:border-primary/30 transition-colors flex flex-row items-center gap-4 p-6"
        >
          <Download className="size-8 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-semibold">Kit média</h3>
            <p className="text-sm text-muted-foreground">
              Logos HD, photos équipe, fiche identité (PDF + ZIP).
            </p>
          </div>
        </a>
        <Link
          href="mailto:press@shopconnect.com"
          className="rounded-xl bg-card text-card-foreground border hover:border-primary/30 transition-colors flex flex-row items-center gap-4 p-6"
        >
          <Mail className="size-8 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-semibold">Contact presse</h3>
            <p className="text-sm text-muted-foreground">
              press@shopconnect.com
            </p>
          </div>
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Communiqués récents</h2>
        <div className="space-y-4">
          {RELEASES.map((r) => (
            <article
              key={r.href}
              className="rounded-xl bg-card text-card-foreground border p-6"
            >
              <div className="flex items-start gap-3">
                <FileText className="size-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <time className="text-xs text-muted-foreground">
                    {new Date(r.date).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h3 className="font-semibold text-lg mt-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {r.excerpt}
                  </p>
                  <Link
                    href={r.href}
                    className="text-primary hover:underline text-sm mt-3 inline-block"
                  >
                    Lire le communiqué →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
