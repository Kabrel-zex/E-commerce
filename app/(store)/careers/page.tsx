import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, MapPin, Clock, ArrowRight, Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Carrières | ShopConnect",
  description:
    "Rejoignez l'équipe ShopConnect et participez à la révolution du commerce digital en Afrique.",
};

interface JobOffer {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "CDI" | "CDD" | "Stage" | "Freelance";
  remote: boolean;
}

const JOBS: JobOffer[] = [
  {
    id: "fe-eng",
    title: "Frontend Engineer (Next.js / React)",
    department: "Engineering",
    location: "Dakar, Sénégal",
    type: "CDI",
    remote: true,
  },
  {
    id: "be-eng",
    title: "Backend Engineer (Java / Spring)",
    department: "Engineering",
    location: "Abidjan, Côte d'Ivoire",
    type: "CDI",
    remote: true,
  },
  {
    id: "product",
    title: "Product Manager — Marketplace",
    department: "Product",
    location: "Douala, Cameroun",
    type: "CDI",
    remote: false,
  },
  {
    id: "growth",
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Remote",
    type: "CDI",
    remote: true,
  },
  {
    id: "support",
    title: "Customer Success Specialist",
    department: "Support",
    location: "Dakar, Sénégal",
    type: "CDD",
    remote: false,
  },
];

const PERKS = [
  { icon: "🌍", title: "Remote-first", text: "Travaillez d'où vous voulez en Afrique." },
  { icon: "📈", title: "Croissance", text: "Stock options et progression rapide." },
  { icon: "🎓", title: "Formation", text: "Budget formation annuel par employé." },
  { icon: "❤️", title: "Mutuelle", text: "Couverture santé pour vous et votre famille." },
];

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <section className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium px-3 py-1 mb-4">
          <Rocket className="size-3.5" aria-hidden="true" /> On recrute
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Construisez le commerce de demain avec nous
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Rejoignez une équipe passionnée qui réinvente l&apos;expérience
          shopping pour des millions d&apos;Africains.
        </p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {PERKS.map((p) => (
          <div key={p.title} className="rounded-xl bg-card text-card-foreground border p-5 text-center">
            <span className="text-3xl mb-2 block">{p.icon}</span>
            <h3 className="font-semibold text-sm">{p.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{p.text}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Postes ouverts ({JOBS.length})</h2>
        <div className="space-y-3">
          {JOBS.map((job) => (
            <Link
              key={job.id}
              href={`/careers/${job.id}`}
              className="rounded-xl bg-card text-card-foreground border hover:border-primary/30 hover:shadow-md transition-all flex flex-row items-center justify-between gap-4 p-5"
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Briefcase className="size-5 text-primary" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold truncate">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span>{job.department}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3" aria-hidden="true" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" /> {job.type}
                    </span>
                    {job.remote && (
                      <span className="inline-flex items-center rounded bg-success/10 text-success text-[10px] font-medium px-1.5 py-0.5 border border-success/20">Remote OK</span>
                    )}
                  </div>
                </div>
              </div>
              <ArrowRight className="size-5 text-muted-foreground/80 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 text-center text-sm text-muted-foreground">
        <p>
          Vous ne trouvez pas votre poste ?{" "}
          <Link href="/contact" className="text-primary hover:underline">
            Envoyez-nous une candidature spontanée
          </Link>
        </p>
      </section>
    </div>
  );
}
