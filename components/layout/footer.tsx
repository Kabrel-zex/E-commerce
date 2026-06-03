import Link from "next/link";
import { ShieldCheck, Truck, CreditCard, Headphones } from "lucide-react";
import { FooterNewsletterForm } from "./footer-newsletter-form";

const FOOTER_LINKS = {
  "À propos": [
    { label: "Qui sommes-nous", href: "/about" },
    { label: "Carrières", href: "/careers" },
    { label: "Presse", href: "/press" },
  ],
  "Aide & contact": [
    { label: "Centre d'aide", href: "/help" },
    { label: "Livraison", href: "/shipping-info" },
    { label: "Retours", href: "/returns-policy" },
    { label: "Nous contacter", href: "/contact" },
  ],
  Vendeurs: [
    { label: "Devenir vendeur", href: "/register/vendor" },
    { label: "Espace vendeur", href: "/seller" },
    { label: "Tarifs", href: "/pricing" },
  ],
  Légal: [
    { label: "CGU", href: "/terms" },
    { label: "Confidentialité", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
  ],
};

const REASSURANCE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé",
    desc: "Wave, Orange Money, Stripe",
  },
  {
    icon: Truck,
    title: "Livraison fiable",
    desc: "Suivi en temps réel",
  },
  {
    icon: CreditCard,
    title: "Retours faciles",
    desc: "7 jours pour changer d'avis",
  },
  {
    icon: Headphones,
    title: "Support 7j/7",
    desc: "Réponse en moins d'une heure",
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      {/* Bandeau réassurance */}
      <div className="border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {REASSURANCE_ITEMS.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-lg p-3 hover:bg-background transition-colors"
              >
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon
                    className="size-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand + newsletter */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 mb-4"
              aria-label="Accueil ShopConnect"
            >
              <div className="size-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  S
                </span>
              </div>
              <span className="text-lg font-bold">ShopConnect</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              La marketplace B2B &amp; B2C nouvelle génération. Paiements
              sécurisés, livraison rapide en Afrique &amp; en Europe.
            </p>
            <FooterNewsletterForm />
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h3 className="text-sm font-semibold mb-4">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ShopConnect. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              CGU
            </Link>
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Confidentialité
            </Link>
            <Link
              href="/cookies"
              className="hover:text-primary transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
