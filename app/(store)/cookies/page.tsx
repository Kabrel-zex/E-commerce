"use client";

import { useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, Shield, BarChart3, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

interface CookieType {
  id: "necessary" | "analytics" | "marketing";
  icon: typeof Shield;
  title: string;
  description: string;
  examples: string;
  required: boolean;
}

const COOKIE_TYPES: CookieType[] = [
  {
    id: "necessary",
    icon: Shield,
    title: "Cookies strictement nécessaires",
    description:
      "Indispensables au fonctionnement de la Plateforme. Ils permettent notamment la connexion à votre compte, la gestion du panier et la sécurité des transactions.",
    examples: "sessionid, csrf_token, auth_token",
    required: true,
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Cookies de mesure d'audience",
    description:
      "Nous permettent de comprendre comment vous utilisez la Plateforme afin de l'améliorer (pages visitées, durée, parcours). Données anonymisées et agrégées.",
    examples: "_ga, _gid, _plausible",
    required: false,
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Cookies marketing",
    description:
      "Permettent de vous proposer des publicités personnalisées sur la Plateforme et sur d'autres sites partenaires.",
    examples: "_fbp, ads_id, retargeting_id",
    required: false,
  },
];

export default function CookiesPage() {
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  const handleToggle = (id: keyof typeof preferences) => {
    if (id === "necessary") return; // toujours actif
    setPreferences((p) => ({ ...p, [id]: !p[id] }));
    setSaved(false);
  };

  const handleSave = () => {
    // TODO: persister dans localStorage + cookie consent
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleAcceptAll = () => {
    setPreferences({ necessary: true, analytics: true, marketing: true });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleRejectAll = () => {
    setPreferences({ necessary: true, analytics: false, marketing: false });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <Cookie className="w-8 h-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">
            Politique de cookies
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Dernière mise à jour : 1er janvier 2026
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Qu&apos;est-ce qu&apos;un cookie ?</h2>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Un cookie est un petit fichier texte déposé sur votre appareil
          lorsque vous visitez un site web. Il permet de mémoriser des
          informations sur votre navigation (préférences, session, etc.) afin
          d&apos;améliorer votre expérience.
        </p>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Settings2 className="w-5 h-5" /> Gérer mes préférences
          </h2>
          {saved && (
            <span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2.5 py-1 border border-success/20">
              Préférences sauvegardées
            </span>
          )}
        </div>

        <div className="space-y-3 mb-6">
          {COOKIE_TYPES.map((type) => (
            <div
              key={type.id}
              className="flex flex-col rounded-xl bg-card text-card-foreground border p-5"
            >
              <div className="flex items-start gap-3">
                <type.icon className="size-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold">{type.title}</h3>
                    <Switch
                      checked={preferences[type.id]}
                      disabled={type.required}
                      onCheckedChange={() => handleToggle(type.id)}
                      aria-label={`Activer ${type.title}`}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {type.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 font-mono">
                    Exemples : {type.examples}
                  </p>
                  {type.required && (
                    <span className="inline-flex items-center rounded bg-muted text-[10px] font-medium px-1.5 py-0.5 text-muted-foreground mt-2">
                      Toujours actif
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={handleSave}>Enregistrer mes préférences</Button>
          <Button variant="outline" onClick={handleAcceptAll}>
            Tout accepter
          </Button>
          <Button variant="ghost" onClick={handleRejectAll}>
            Tout refuser
          </Button>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Durée de conservation</h2>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Les cookies sont conservés pour une durée maximale de 13 mois, après
          quoi votre consentement vous est à nouveau demandé. Vous pouvez à
          tout moment modifier vos choix depuis cette page.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">Plus d&apos;informations</h2>
        <p className="text-sm text-foreground/80 mb-4">
          Pour en savoir plus sur le traitement de vos données personnelles,
          consultez notre Politique de confidentialité.
        </p>
        <Button size="sm" variant="outline" render={<Link href="/privacy" />}>
          Politique de confidentialité →
        </Button>
      </section>
    </div>
  );
}
