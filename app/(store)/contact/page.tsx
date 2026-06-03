"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SUBJECTS = [
  { value: "support", label: "Support technique" },
  { value: "billing", label: "Facturation / Paiement" },
  { value: "order", label: "Question sur une commande" },
  { value: "vendor", label: "Devenir vendeur" },
  { value: "enterprise", label: "Offre Enterprise" },
  { value: "press", label: "Presse / Média" },
  { value: "other", label: "Autre" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "support",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: POST /api/v1/contact
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">Contactez-nous</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Une question, un problème, une suggestion ? Notre équipe répond en
          moins de 24h en semaine.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="space-y-4 lg:col-span-1">
          <div className="rounded-xl bg-card text-card-foreground border p-5">
            <Mail className="size-6 text-primary mb-2" aria-hidden="true" />
            <h3 className="font-semibold mb-1">Email</h3>
            <a href="mailto:contact@shopconnect.com" className="text-sm text-primary hover:underline">contact@shopconnect.com</a>
          </div>
          <div className="rounded-xl bg-card text-card-foreground border p-5">
            <Phone className="size-6 text-primary mb-2" aria-hidden="true" />
            <h3 className="font-semibold mb-1">Téléphone</h3>
            <a href="tel:+221338000000" className="text-sm text-primary hover:underline">+221 33 800 00 00</a>
            <p className="text-xs text-muted-foreground mt-1">Lun–Ven, 9h–18h</p>
          </div>
          <div className="rounded-xl bg-card text-card-foreground border p-5">
            <MapPin className="size-6 text-primary mb-2" aria-hidden="true" />
            <h3 className="font-semibold mb-1">Bureaux</h3>
            <p className="text-sm text-muted-foreground">12 Avenue Léopold Sédar Senghor<br />Dakar, Sénégal</p>
          </div>
          <div className="rounded-xl bg-primary text-primary-foreground p-5">
            <MessageCircle className="size-6 mb-2 opacity-80" aria-hidden="true" />
            <h3 className="font-semibold mb-1">Chat en direct</h3>
            <p className="text-sm opacity-90">
              Cliquez sur la bulle en bas à droite pour discuter en direct
              avec notre IA ou un agent.
            </p>
          </div>
        </aside>

        <section className="lg:col-span-2">
          <div className="rounded-xl bg-card text-card-foreground border p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-8" role="status" aria-live="polite">
                <CheckCircle2 className="size-16 mx-auto text-success mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-bold mb-2">Message envoyé !</h2>
                <p className="text-muted-foreground mb-6">
                  Merci pour ton message. On te répondra à <strong>{form.email}</strong> sous 24h.
                </p>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "support", message: "" });
                  }}
                >
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Formulaire de contact">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">Nom complet *</Label>
                    <Input
                      id="contact-name"
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jean Dupont"
                      autoComplete="name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email">Email *</Label>
                    <Input
                      id="contact-email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="vous@exemple.com"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Sujet *</Label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">Message *</Label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm min-h-[80px] resize-y"
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" /> Envoyer le message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
