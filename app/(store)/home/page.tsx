

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Headphones,
  Zap,
  Star,
  Users,
  Globe,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Store,
  MapPin,
} from "lucide-react";
import { ProductCard } from "@/components/features/products/product-card";
import { Button } from "@/components/ui/button";
import { NewsletterSection } from "./_components/newsletter-section";
import type { Product } from "@/types/product.types";

// ─── Mock data ────────────────────────────────────────────────────────────────
// TODO: replace with /api/v1/products?featured=true&limit=8
const mockProduct = (
  id: string,
  name: string,
  slug: string,
  price: number,
  compareAt: number | undefined,
  imgId: string,
  rating: number,
  reviews: number,
  vendorName: string,
  stock: number,
  category: string,
): Product => ({
  id,
  name,
  slug,
  description: name,
  price,
  compareAtPrice: compareAt,
  currency: "XOF",
  images: [
    {
      id: `${id}-img`,
      url: `https://images.unsplash.com/photo-${imgId}?w=600&h=600&fit=crop&q=80`,
      alt: name,
      position: 0,
    },
  ],
  category: { id: "cat", name: category, slug: category.toLowerCase(), level: 0, productCount: 0 },
  vendor: { id: "v1", name: vendorName, slug: "vendor", rating: 4.7 },
  variants: [],
  attributes: [],
  rating,
  reviewCount: reviews,
  stock,
  sku: `SKU-${id}`,
  status: "ACTIVE",
  tags: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

const BESTSELLERS: Product[] = [
  mockProduct("1", "Casque audio sans fil Premium", "casque-audio-premium", 75000, 95000, "1505740420928-5e560c06d30e", 4.8, 412, "TechPro Store", 23, "Électronique"),
  mockProduct("2", "Montre connectée Sport", "montre-sport", 125000, 150000, "1523275335684-37898b6baf30", 4.7, 287, "Atelier Kabrel", 12, "Mode"),
  mockProduct("3", "Sneakers Urban Edition", "sneakers-urban", 45000, undefined, "1542291026-7eec264c27ff", 4.6, 198, "Boutique Élégance", 34, "Mode"),
  mockProduct("4", "Smartphone 128 Go", "smartphone-128", 215000, 245000, "1511707171634-5f897ff02aa9", 4.9, 1024, "TechPro Store", 8, "Électronique"),
  mockProduct("5", "Sac à dos Voyageur", "sac-dos-voyageur", 38000, undefined, "1553062407-98eeb64c6a62", 4.5, 156, "Atelier Kabrel", 45, "Mode"),
  mockProduct("6", "Lunettes solaires Polarisées", "lunettes-solaires", 28000, 35000, "1572635196237-14b3f281503f", 4.4, 89, "Boutique Élégance", 67, "Mode"),
  mockProduct("7", "Ordinateur portable 14\"", "ordinateur-14", 485000, 550000, "1496181133206-80ce9b88a853", 4.8, 342, "TechPro Store", 5, "Électronique"),
  mockProduct("8", "Appareil photo Mirrorless", "appareil-mirrorless", 720000, undefined, "1502920917128-1aa500764cbd", 4.9, 76, "TechPro Store", 3, "Électronique"),
];

const NEW_ARRIVALS: Product[] = [
  mockProduct("n1", "Bouilloire électrique vintage", "bouilloire-vintage", 22000, undefined, "1571167530149-c1105da4c2c7", 4.3, 24, "Maison Confort", 18, "Maison"),
  mockProduct("n2", "Tapis berbère artisanal", "tapis-berbere", 95000, 120000, "1505691938895-1758d7feb511", 4.9, 12, "Saveurs du Terroir", 4, "Maison"),
  mockProduct("n3", "Coffret Soins Naturels", "coffret-soins", 18000, undefined, "1556228720-195a672e8a03", 4.7, 56, "Beauté Naturelle", 28, "Beauté"),
  mockProduct("n4", "Café Arabica Premium 1 kg", "cafe-arabica", 8500, undefined, "1559056199-641a0ac8b55e", 4.8, 234, "Saveurs du Terroir", 89, "Alimentation"),
];

const CATEGORIES = [
  { name: "Électronique", slug: "electronique", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop&q=80", count: 1250, gradient: "from-blue-500/10 to-cyan-500/10" },
  { name: "Mode", slug: "mode", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop&q=80", count: 3400, gradient: "from-pink-500/10 to-rose-500/10" },
  { name: "Maison", slug: "maison-jardin", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop&q=80", count: 890, gradient: "from-amber-500/10 to-orange-500/10" },
  { name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&h=200&fit=crop&q=80", count: 670, gradient: "from-green-500/10 to-emerald-500/10" },
  { name: "Beauté", slug: "beaute-sante", image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=200&h=200&fit=crop&q=80", count: 1100, gradient: "from-purple-500/10 to-fuchsia-500/10" },
  { name: "Alimentation", slug: "alimentation", image: "https://images.unsplash.com/photo-1606787366850-68f349f0e7f8?w=200&h=200&fit=crop&q=80", count: 540, gradient: "from-red-500/10 to-orange-500/10" },
];

const FEATURES = [
  { icon: ShieldCheck, title: "Paiement sécurisé", desc: "Stripe, Orange Money, Wave" },
  { icon: Truck, title: "Livraison rapide", desc: "2 à 5 jours en moyenne" },
  { icon: Headphones, title: "Support 24/7", desc: "Chatbot IA + agents" },
  { icon: Zap, title: "IA intégrée", desc: "Recommandations personnalisées" },
];

const TRUST_STATS = [
  { icon: Star, value: "25 000+", label: "Produits" },
  { icon: Users, value: "5 000+", label: "Vendeurs vérifiés" },
  { icon: ShieldCheck, value: "99,9%", label: "Satisfaction" },
  { icon: Globe, value: "15+", label: "Pays desservis" },
];

const FEATURED_VENDORS = [
  { slug: "techpro-store", name: "TechPro Store", description: "Smartphones, ordinateurs et accessoires high-tech", products: 289, rating: 4.6, location: "Abidjan", image: "1556761175-5973dc0f32e7" },
  { slug: "saveurs-du-terroir", name: "Saveurs du Terroir", description: "Produits artisanaux et épices d'Afrique de l'Ouest", products: 64, rating: 4.9, location: "Bamako", image: "1542838132-92c53300491e" },
  { slug: "atelier-kabrel", name: "Atelier Kabrel", description: "Mode et accessoires faits main par des artisans", products: 112, rating: 4.7, location: "Douala", image: "1441986300917-64674bd600d8" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ═══ Hero ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> +25 000 produits, livraison sous 5 jours
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
                Achetez malin,<br />vendez en grand sur{" "}
                <span className="text-gradient">ShopConnect</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
                La marketplace B2B & B2C qui connecte 5&nbsp;000 vendeurs vérifiés à des millions
                d&apos;acheteurs. Paiements sécurisés, IA intégrée, livraison dans 15 pays.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <Button
                  size="lg"
                  className="shadow-lg shadow-primary/25"
                  render={<Link href="/products" />}
                >
                  Découvrir les produits <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/register/vendor" />}
                >
                  Devenir vendeur
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /> Sans engagement</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /> Inscription gratuite</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /> Support 7j/7</span>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square max-w-md ml-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[3rem] rotate-6" />
                <div className="absolute inset-0 bg-background rounded-[3rem] -rotate-3 shadow-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=800&fit=crop&q=80" alt="Shopping" fill className="object-cover" priority />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-background rounded-2xl shadow-xl p-4 flex items-center gap-3 border">
                  <div className="size-10 rounded-full bg-success/10 flex items-center justify-center"><TrendingUp className="size-5 text-success" aria-hidden="true" /></div>
                  <div><p className="text-xs text-muted-foreground">Aujourd&apos;hui</p><p className="text-sm font-bold">+1 240 commandes</p></div>
                </div>
                <div className="absolute -top-6 -right-6 bg-background rounded-2xl shadow-xl p-4 flex items-center gap-3 border">
                  <div className="size-10 rounded-full bg-warning/10 flex items-center justify-center"><Star className="size-5 text-warning fill-warning" aria-hidden="true" /></div>
                  <div><p className="text-xs text-muted-foreground">Note moyenne</p><p className="text-sm font-bold">4,8 / 5</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Features Bar ═══════════════════════════════════════════════════ */}
      <section className="py-10 bg-muted/40 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-start gap-3 p-4 bg-background rounded-2xl border hover:shadow-md transition-shadow">
                <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><f.icon className="size-5 text-primary" aria-hidden="true" /></div>
                <div><h3 className="text-sm font-semibold">{f.title}</h3><p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Best-sellers ═══════════════════════════════════════════════════ */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                <TrendingUp className="w-3.5 h-3.5" /> Tendances
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold">Meilleures ventes</h2>
              <p className="text-muted-foreground text-sm mt-1">Les produits préférés de nos clients ce mois-ci</p>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/products?sort=bestsellers" />}>
              Tout voir <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {BESTSELLERS.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ═══ Categories ═════════════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold">Explorer par catégorie</h2>
            <p className="text-muted-foreground text-sm mt-2">Trouvez exactement ce que vous cherchez</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className={`flex flex-col items-center rounded-xl bg-gradient-to-br ${cat.gradient} border hover:border-primary/30 hover:shadow-md transition-all p-6 text-center group`}>
                <div className="relative size-14 rounded-xl overflow-hidden mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-semibold text-sm">{cat.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{cat.count.toLocaleString("fr-FR")} produits</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ New Arrivals ═══════════════════════════════════════════════════ */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                <Clock className="size-3.5" aria-hidden="true" /> Nouveautés
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold">Tout juste arrivés</h2>
              <p className="text-muted-foreground text-sm mt-1">Les dernières pépites ajoutées par nos vendeurs</p>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/products?sort=newest" />}>
              Tout voir <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {NEW_ARRIVALS.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ═══ Featured Vendors ═══════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                <Store className="size-3.5" aria-hidden="true" /> Boutiques à la une
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold">Vendeurs de confiance</h2>
              <p className="text-muted-foreground text-sm mt-1">Découvrez les boutiques qui font la différence</p>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/vendors" />}>
              Tout voir <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_VENDORS.map((v) => (
              <Link key={v.slug} href={`/vendors/${v.slug}`} className="flex flex-col rounded-xl bg-card text-card-foreground border hover:shadow-xl hover:border-primary/30 transition-all overflow-hidden group" aria-label={`Visiter la boutique ${v.name}`}>
                <div className="relative aspect-[16/9] bg-muted overflow-hidden">
                  <Image src={`https://images.unsplash.com/photo-${v.image}?w=800&h=450&fit=crop&q=80`} alt={`Couverture de la boutique ${v.name}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{v.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="size-3" aria-hidden="true" /> {v.location}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success text-[11px] font-medium px-2 py-0.5 border border-success/20"><ShieldCheck className="size-3" aria-hidden="true" /> Vérifié</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{v.description}</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t text-sm">
                    <span className="flex items-center gap-1" aria-label={`Note ${v.rating} sur 5`}><Star className="size-4 text-warning fill-warning" aria-hidden="true" /><strong>{v.rating}</strong></span>
                    <span className="text-muted-foreground">{v.products} produits</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Promo Banner ═══════════════════════════════════════════════════ */}
      <section className="relative py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="size-12 mx-auto mb-4 opacity-80" aria-hidden="true" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Vendez sur ShopConnect</h2>
          <p className="text-primary-foreground/85 max-w-xl mx-auto mb-8 text-lg">
            Rejoins des milliers de vendeurs. Catalogue, commandes, analytics et IA pricing
            depuis un tableau de bord unifié.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="bg-background text-primary hover:bg-background/30 shadow-lg"
              render={<Link href="/register/vendor" />}
            >
              Ouvrir ma boutique gratuitement
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground"
              render={<Link href="/pricing" />}
            >
              Voir les tarifs
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ Trust Stats ════════════════════════════════════════════════════ */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="size-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center"><stat.icon className="size-6 text-primary" aria-hidden="true" /></div>
                <p className="text-2xl lg:text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Newsletter (client component) ══════════════════════════════════ */}
      <NewsletterSection />
    </div>
  );
}
