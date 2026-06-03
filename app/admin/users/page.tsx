"use client";

import { useQuery } from "@tanstack/react-query";
import { Users, Search, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { adminApi } from "@/lib/api/admin.api";
import { ROLE_LABELS } from "@/lib/constants/roles";
import { formatDate } from "@/lib/utils/format";
import type { Role } from "@/types/auth.types";

export default function AdminUsersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => adminApi.users({ page: 0, size: 20 }).then((r) => r.data),
  });

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Gestion des utilisateurs</h1>
        <span className="inline-flex items-center rounded-full bg-primary/10 text-primary text-xs font-medium px-2 py-0.5">{data?.totalElements ?? 0} utilisateurs</span>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="flex items-center gap-2 flex-1 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm">
          <Search className="size-4 opacity-50" aria-hidden="true" />
          <input type="text" placeholder="Rechercher par nom, email..." className="grow bg-transparent outline-none" />
        </div>
        <select className="flex h-8 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
          <option value="">Tous les rôles</option>
          {Object.entries(ROLE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      <div className="rounded-xl bg-card text-card-foreground border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Utilisateur</th>
                <th className="text-left px-4 py-3 font-medium">Rôle</th>
                <th className="text-left px-4 py-3 font-medium">Statut</th>
                <th className="text-left px-4 py-3 font-medium">Inscription</th>
                <th className="text-left px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i} className="border-b last:border-0">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                    ))}
                  </tr>
                ))
              ) : data?.content && data.content.length > 0 ? (
                data.content.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/50 border-b last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                          <span className="text-xs">{user.firstName[0]}{user.lastName[0]}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.firstName} {user.lastName}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="inline-flex items-center rounded-full bg-muted/10 text-muted-foreground text-xs font-medium px-2 py-0.5">{ROLE_LABELS[user.role as Role]}</span></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${user.emailVerified ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                        {user.emailVerified ? "Vérifié" : "Non vérifié"}
                      </span>
                    </td>
                    <td className="text-sm text-muted-foreground px-4 py-3">{formatDate(user.createdAt)}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="sm" className="rounded-full">
                        <MoreVertical className="size-4" aria-hidden="true" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-muted-foreground">
                    <Users className="size-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                    Aucun utilisateur trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
