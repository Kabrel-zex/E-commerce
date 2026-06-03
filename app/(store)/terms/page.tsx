import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation | ShopConnect",
  description:
    "Conditions générales d'utilisation et de vente de la plateforme ShopConnect.",
};

const SECTIONS = [
  {
    id: "objet",
    title: "1. Objet",
    body: `Les présentes Conditions Générales d'Utilisation (« CGU ») régissent l'utilisation de la plateforme ShopConnect (« la Plateforme »), éditée par Kabrel Tech SARL. En accédant à la Plateforme ou en créant un compte, vous acceptez sans réserve l'intégralité des présentes CGU.`,
  },
  {
    id: "definitions",
    title: "2. Définitions",
    body: `« Utilisateur » : toute personne physique ou morale utilisant la Plateforme.
« Acheteur » : Utilisateur qui passe commande de produits.
« Vendeur » : Utilisateur professionnel autorisé à proposer des produits à la vente.
« Compte » : espace personnel sécurisé permettant l'utilisation des services.`,
  },
  {
    id: "inscription",
    title: "3. Inscription et compte",
    body: `L'inscription nécessite la fourniture d'informations exactes et à jour. L'Utilisateur s'engage à préserver la confidentialité de ses identifiants. Toute action effectuée depuis un compte est présumée provenir de son titulaire. La Plateforme se réserve le droit de suspendre tout compte présentant un comportement frauduleux.`,
  },
  {
    id: "commandes",
    title: "4. Commandes et paiement",
    body: `Le contrat de vente est conclu directement entre l'Acheteur et le Vendeur. ShopConnect agit en qualité d'intermédiaire technique. Le paiement est traité par des prestataires certifiés PCI-DSS et conservé en séquestre jusqu'à la confirmation de réception du produit par l'Acheteur.`,
  },
  {
    id: "livraison",
    title: "5. Livraison",
    body: `Les délais et frais de livraison sont indiqués au moment de la commande. Le risque de perte ou de détérioration est transféré à l'Acheteur lors de la prise de possession du bien.`,
  },
  {
    id: "retours",
    title: "6. Droit de rétractation",
    body: `L'Acheteur dispose d'un délai de 14 jours calendaires à compter de la réception du produit pour exercer son droit de rétractation, sauf produits exclus listés dans notre Politique de retours.`,
  },
  {
    id: "responsabilite",
    title: "7. Responsabilité",
    body: `ShopConnect ne saurait être tenue responsable des dommages indirects résultant de l'utilisation de la Plateforme. La responsabilité de la Plateforme est limitée au montant total payé par l'Utilisateur au cours des 12 mois précédant la survenance du dommage.`,
  },
  {
    id: "propriete",
    title: "8. Propriété intellectuelle",
    body: `Tous les éléments de la Plateforme (logo, design, code, contenus éditoriaux) sont la propriété exclusive de Kabrel Tech SARL ou de ses partenaires. Toute reproduction non autorisée est interdite.`,
  },
  {
    id: "donnees",
    title: "9. Données personnelles",
    body: `Le traitement des données personnelles est régi par notre Politique de confidentialité, accessible à l'adresse /privacy.`,
  },
  {
    id: "modification",
    title: "10. Modifications",
    body: `Les CGU peuvent être modifiées à tout moment. Les Utilisateurs sont informés par email au moins 30 jours avant l'entrée en vigueur des modifications.`,
  },
  {
    id: "droit",
    title: "11. Droit applicable",
    body: `Les présentes CGU sont régies par le droit sénégalais. Tout litige sera soumis à la compétence exclusive des tribunaux de Dakar.`,
  },
];

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-8 h-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">
            Conditions Générales d&apos;Utilisation
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Dernière mise à jour : 1er janvier 2026
        </p>
      </header>

      <nav className="rounded-xl bg-muted/50 border mb-10">
        <div className="p-5">
          <h2 className="font-semibold mb-3">Sommaire</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-primary hover:underline"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <article className="space-y-8 prose-sm max-w-none">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-20">
            <h2 className="text-xl font-bold mb-3">{s.title}</h2>
            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
              {s.body}
            </p>
          </section>
        ))}
      </article>

      <footer className="mt-12 pt-6 border-t border text-xs text-muted-foreground">
        <p>
          ShopConnect est édité par <strong>Kabrel Tech SARL</strong>, RC
          Dakar SN-DKR-2024-B-12345, capital 10 000 000 FCFA, dont le siège
          social est situé 12 Avenue Léopold Sédar Senghor, Dakar, Sénégal.
        </p>
      </footer>
    </div>
  );
}
