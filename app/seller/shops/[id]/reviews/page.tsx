"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Star, ThumbsUp } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { formatDate } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useParams } from "next/navigation";

export default function ShopReviewsPage() {
  const [search, setSearch] = useState("");
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["shop-reviews", id],
    queryFn: () => vendorApi.reviews(id as string).then((r) => r.data),
  });

  const reviews = (data ?? []).filter((r) =>
    r.userName.toLowerCase().includes(search.toLowerCase()) || r.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Rechercher un avis..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : reviews.length === 0 ? (
        <div className="text-center py-12 border rounded-xl bg-card">
          <Star className="size-8 mx-auto text-muted-foreground" />
          <p className="text-muted-foreground mt-2">Aucun avis pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold">{r.userName.charAt(0).toUpperCase()}</div>
                  <span className="text-sm font-medium">{r.userName}</span>
                </div>
                <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`size-4 ${i < r.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"}`} />
                ))}
                <Badge variant="outline" className="ml-2 text-xs">{r.productName}</Badge>
              </div>
              <p className="text-sm mt-2">{r.content}</p>
              <div className="flex items-center gap-2 mt-3">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><ThumbsUp className="size-3" /> Utile</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
