"use client";
import Link from "next/link";
import { Plus, User, Shield, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const MEMBERS = [
  { id: "1", name: "Amadou Diallo", email: "amadou@company.com", role: "ADMIN" as const },
  { id: "2", name: "Fatou Sow", email: "fatou@company.com", role: "BUYER" as const },
  { id: "3", name: "Moussa Ndiaye", email: "moussa@company.com", role: "VIEWER" as const },
];

const ROLE_ICONS = { ADMIN: Shield, BUYER: User, VIEWER: Eye };

export default function TeamPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Équipe</h1><Button size="sm" render={<Link href="/b2b/team/invite" />}><Plus className="size-4" aria-hidden="true" /> Inviter</Button></div>
      <div className="space-y-3">
        {MEMBERS.map((m) => {
          const Icon = ROLE_ICONS[m.role]; return (
            <Link key={m.id} href={`/b2b/team/${m.id}`} className="rounded-xl bg-card text-card-foreground border shadow-sm hover:shadow-md transition-shadow block p-4">
              <div className="flex flex-row items-center gap-4"><div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><span className="text-sm">{m.name[0]}</span></div><div className="flex-1"><p className="font-medium text-sm">{m.name}</p><p className="text-xs text-muted-foreground">{m.email}</p></div><div className="flex items-center gap-1"><Icon className="size-4 text-muted-foreground" aria-hidden="true" /><span className="inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 border">{m.role}</span></div></div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
