import type { Metadata } from "next";
import { Truck, Clock, Globe, Shield, Package, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Livraison | ShopConnect",
  description:
    "Informations sur les modes de livraison, délais, zones desservies et frais de port ShopConnect.",
};

interface ShippingZone {
  zone: string;
  delay: string;
  price: string;
  freeFrom: string;
}

const ZONES: ShippingZone[] = [
  { zone: "Dakar et banlieue", delay: "24-48h", price: "1 500 FCFA", freeFrom: "25 000 FCFA" },
  { zone: "Régions Sénégal", delay: "2-4 jours", price: "3 000 FCFA", freeFrom: "50 000 FCFA" },
  { zone: "Côte d'Ivoire", delay: "3-5 jours", price: "4 500 FCFA", freeFrom: "75 000 FCFA" },
  { zone: "Mali, Burkina Faso", delay: "4-7 jours", price: "5 500 FCFA", freeFrom: "75 000 FCFA" },
  { zone: "Cameroun, Gabon", delay: "5-8 jours", price: "6 500 FCFA", freeFrom: "100 000 FCFA" },
  { zone: "Reste Afrique de l'Ouest/Centrale", delay: "7-12 jours", price: "Variable", freeFrom: "—" },
];

const STEPS = [
  { icon: Package, title: "Commande validée", text: "Le vendeur reçoit votre commande et prépare le colis." },
  { icon: Truck, title: "Prise en charge", text: "Le transporteur récupère votre colis sous 24h ouvrées." },
  { icon: MapPin, title: "En cours d'acheminement", text: "Suivez votre colis en temps réel dans Mon compte." },
  { icon: Shield, title: "Livraison sécurisée", text: "Signature obligatoire pour les commandes > 50 000 FCFA." },
];

export default function ShippingInfoPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="text-center mb-12">
        <Truck className="w-12 h-12 mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-bold mb-3">Informations de livraison</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Modes, délais et frais de port pour toutes les commandes ShopConnect.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        <div className="rounded-xl bg-card text-card-foreground border p-6">
          <Clock className="size-6 text-primary mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-2">Délais</h3>
          <p className="text-sm text-muted-foreground">
            Préparation 24h en moyenne, puis 2 à 12 jours selon la zone.
            Estimation précise affichée au checkout.
          </p>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border p-6">
          <Globe className="size-6 text-primary mb-2" aria-hidden="true" />
          <h3 className="font-semibold mb-2">Couverture</h3>
          <p className="text-sm text-muted-foreground">
            Livraison dans 15 pays d&apos;Afrique de l&apos;Ouest et Centrale,
            avec relais partenaires dans chaque grande ville.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Zones et tarifs</h2>
        <div className="overflow-x-auto">
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th>Zone</th>
                <th>Délai</th>
                <th>Tarif standard</th>
                <th>Livraison offerte dès</th>
              </tr>
            </thead>
            <tbody>
              {ZONES.map((z) => (
                <tr key={z.zone}>
                  <td className="font-medium">{z.zone}</td>
                  <td>{z.delay}</td>
                  <td>{z.price}</td>
                  <td>{z.freeFrom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          Les tarifs peuvent varier selon le poids et le volume du colis.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Étapes de la livraison</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="rounded-xl bg-card text-card-foreground border p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <step.icon className="size-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
              <p className="text-xs text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-info/10 border border-info/30 rounded-xl p-6">
        <h3 className="font-semibold mb-2">Livraison Express</h3>
        <p className="text-sm text-foreground/80">
          Pour les commandes urgentes à Dakar et Abidjan, optez pour la
          livraison Express le jour même (sous 4h), disponible au checkout pour
          un supplément de 3 000 FCFA.
        </p>
      </section>
    </div>
  );
}
