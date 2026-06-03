"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2, Gift, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    // TODO: POST /api/v1/newsletter/subscribe
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-muted via-background to-muted">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-card text-card-foreground border shadow-xl overflow-hidden">
          <div className="p-8 md:p-10 relative">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 size-32 bg-primary/5 rounded-full blur-3xl"
            />
            <div className="relative text-center">
              <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-primary/10 mb-4">
                <Mail className="size-7 text-primary" aria-hidden="true" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Reste informé des bons plans
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Reçois nos meilleures offres, nouveautés et conseils shopping
                directement dans ta boîte mail.
              </p>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center gap-3 py-4"
                >
                  <div className="size-14 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle2
                      className="size-7 text-success"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-semibold">Merci pour ton inscription !</p>
                  <p className="text-sm text-muted-foreground">
                    Tu recevras bientôt tes premières offres exclusives.
                  </p>
                </div>
              ) : (
                <>
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Inscription à la newsletter"
                    className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
                  >
                    <Input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      aria-label="Votre adresse email"
                      className="flex-1"
                      disabled={loading}
                    />
                    <Button type="submit" disabled={loading}>
                      {loading ? (
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Send className="size-4" aria-hidden="true" />
                      )}
                      S&apos;abonner
                    </Button>
                  </form>

                  <div className="flex items-center justify-center gap-4 mt-5 text-xs text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Gift
                        className="size-3.5 text-primary"
                        aria-hidden="true"
                      />{" "}
                      Offre de bienvenue −10%
                    </span>
                    <span aria-hidden="true">•</span>
                    <span>Pas de spam</span>
                    <span aria-hidden="true">•</span>
                    <span>Désabonnement en 1 clic</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
