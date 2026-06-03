"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FooterNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    // TODO: POST /api/v1/newsletter/subscribe
    await new Promise((r) => setTimeout(r, 600));
    setStatus("success");
    setEmail("");
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-2 text-sm text-success rounded-md bg-success/10 px-3 py-2"
      >
        <CheckCircle2 className="size-4" aria-hidden="true" />
        <span>Merci, inscription confirmée.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex gap-1.5"
      aria-label="S'abonner à la newsletter"
    >
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="vous@exemple.com"
        aria-label="Votre adresse email"
        className="h-9 flex-1 min-w-0"
        disabled={status === "loading"}
      />
      <Button
        type="submit"
        size="default"
        className="size-9 px-0 shrink-0"
        aria-label="S'abonner à la newsletter"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
      </Button>
    </form>
  );
}
