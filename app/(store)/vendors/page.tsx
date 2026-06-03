"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Store,
  Star,
  MapPin,
  ShieldCheck,
  Search,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";

interface VendorSummary {
  slug: string;
  name: string;
  city: string;
  country: string;
  rating: number;
  reviewsCount: number;
  productsCount: number;
  verified: boolean;
  category: string;
  description: string;
}

// TODO: replace with real fetch from /api/v1/vendors
const MOCK_VENDORS: VendorSummary[] = [
  {
    slug: "boutique-elegance",
    name: "Boutique Élégance",
    city: "Dakar",
    country: "Sénégal",
    rating: 4.8,
    reviewsCount: 320,
    productsCount: 145,
    verified: true,
    category: "Mode & Accessoires",
    description: "Vêtements et accessoires de qualité supérieure.",
  },
  {
    slug: "tech-pro-store",
    name: "Tech Pro Store",
    city: "Abidjan",
    country: "Côte d'Ivoire",
    rating: 4.6,
    reviewsCount: 512,
    productsCount: 289,
    verified: true,
    category: "Électronique",
    description: "Smartphones, ordinateurs et accessoires high-tech.",
  },
  {
    slug: "saveurs-du-terroir",
    name: "Saveurs du Terroir",
    city: "Bamako",
    country: "Mali",
    rating: 4.9,
    reviewsCount: 187,
    productsCount: 64,
    verified: true,
    category: "Alimentation",
    description: "Produits artisanaux et épices d'Afrique de l'Ouest.",
  },
  {
    slug: "deco-design",
    name: "Déco Design",
    city: "Yaoundé",
    country: "Cameroun",
    rating: 4.5,
    reviewsCount: 98,
    productsCount: 73,
    verified: false,
    category: "Maison & Décoration",
    description: "Mobilier et objets de décoration tendance.",
  },
  {
    slug: "atelier-kabrel",
    name: "Atelier Kabrel",
    city: "Douala",
    country: "Cameroun",
    rating: 4.7,
    reviewsCount: 245,
    productsCount: 112,
    verified: true,
    category: "Artisanat",
    description: "Objets faits main par des artisans locaux.",
  },
  {
    slug: "beaute-naturelle",
    name: "Beauté Naturelle",
    city: "Dakar",
    country: "Sénégal",
    rating: 4.4,
    reviewsCount: 156,
    productsCount: 89,
    verified: false,
    category: "Beauté & Bien-être",
    description: "Cosmétiques bio et soins naturels.",
  },
];

const CATEGORIES = [
  "Toutes",
  "Mode & Accessoires",
  "Électronique",
  "Alimentation",
  "Maison & Décoration",
  "Artisanat",
  "Beauté & Bien-être",
];

export default function VendorsDirectoryPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Toutes");

  const filtered = useMemo(() => {
    return MOCK_VENDORS.filter((v) => {
      const matchQuery =
        !query ||
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.city.toLowerCase().includes(query.toLowerCase());
      const matchCategory =
        activeCategory === "Toutes" || v.category === activeCategory;
      return matchQuery && matchCategory;
    });
  }, [query, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Boutiques partenaires</h1>
        <p className="text-muted-foreground">
          Découvre {MOCK_VENDORS.length} vendeurs de confiance partout en
          Afrique.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Rechercher une boutique ou une ville…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Rechercher une boutique"
            className="h-10 pl-10"
          />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filtrer par catégorie"
        className="flex gap-2 overflow-x-auto pb-2 mb-6"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <Button
              key={cat}
              role="tab"
              aria-selected={active}
              size="sm"
              variant={active ? "default" : "ghost"}
              onClick={() => setActiveCategory(cat)}
              className="whitespace-nowrap shrink-0"
            >
              {cat}
            </Button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Store}
          title="Aucune boutique trouvée"
          description="Modifie ta recherche ou change de catégorie."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((vendor) => (
            <Link
              key={vendor.slug}
              href={`/vendors/${vendor.slug}`}
              className="flex flex-col rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md hover:border-primary/30 transition-all p-5"
              aria-label={`Visiter la boutique ${vendor.name}`}
            >
              <div className="flex items-start gap-3">
                <div
                  aria-hidden="true"
                  className="size-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"
                >
                  <Store className="size-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold truncate">{vendor.name}</h2>
                    {vendor.verified && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success text-[10px] font-medium px-1.5 py-0.5 border border-success/20 shrink-0"
                        aria-label="Vendeur vérifié"
                      >
                        <ShieldCheck
                          className="size-3"
                          aria-hidden="true"
                        />
                        Vérifié
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {vendor.category}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 mt-3">
                {vendor.description}
              </p>

              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-4">
                <span
                  className="flex items-center gap-1"
                  aria-label={`Note ${vendor.rating} sur 5 — ${vendor.reviewsCount} avis`}
                >
                  <Star
                    className="size-3.5 text-warning fill-warning"
                    aria-hidden="true"
                  />
                  <strong className="text-foreground">{vendor.rating}</strong>
                  <span className="tabular-nums">({vendor.reviewsCount})</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden="true" /> {vendor.city}
                </span>
                <span className="flex items-center gap-1 ml-auto tabular-nums">
                  <TrendingUp className="size-3.5" aria-hidden="true" />{" "}
                  {vendor.productsCount}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
