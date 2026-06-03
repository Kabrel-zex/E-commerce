"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Search, Plus, Pencil, Trash2, Users } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const ROLE_BADGE: Record<string, string> = {
  OWNER: "bg-primary/10 text-primary",
  MANAGER: "bg-info/10 text-info",
  STAFF: "bg-muted/10 text-muted-foreground",
};

export default function ShopMembersPage() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["shop-members", id],
    queryFn: () => vendorApi.members(id as string).then((r) => r.data),
  });

  const members = (data ?? []).filter((m) =>
    m.email.toLowerCase().includes(search.toLowerCase()) || m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Rechercher un membre..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button size="sm"><Plus className="size-4 mr-1" /> Inviter</Button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : members.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <Users className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucun membre dans cette boutique.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr><th className="text-left px-4 py-3 font-medium">Nom</th><th className="text-left px-4 py-3 font-medium">Email</th><th className="text-left px-4 py-3 font-medium">Rôle</th><th className="text-left px-4 py-3 font-medium text-right">Actions</th></tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{m.name}</td>
                  <td className="px-4 py-3">{m.email}</td>
                  <td className="px-4 py-3"><Badge variant="outline" className={ROLE_BADGE[m.role] ?? "bg-muted"}>{m.role}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="size-8"><Pencil className="size-4" /></Button>
                      <Button variant="ghost" size="icon" className="size-8 text-destructive"><Trash2 className="size-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
