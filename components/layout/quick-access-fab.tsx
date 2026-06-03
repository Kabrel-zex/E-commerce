"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, MessageCircle, Sparkles, X } from "lucide-react";

/**
 * Floating action button anchored to the bottom-left corner of every page.
 * Provides one-click access to the AI chatbot or the real-time messaging.
 * Hidden on the messaging and chatbot pages themselves to avoid covering UI.
 */
export function QuickAccessFab() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  // Hide on full-screen chat pages.
  const hidden =
    pathname?.startsWith("/messages") || pathname?.startsWith("/chatbot");

  // Close menu on outside click.
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (hidden) return null;

  return (
    <div
      ref={ref}
      className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-2"
    >
      {/* Action menu */}
      <div
        className={`flex flex-col gap-2 transition-all duration-200 origin-bottom-left ${open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-90 pointer-events-none"
          }`}
      >
        <Link
          href="/chatbot"
          onClick={() => setOpen(false)}
          className="inline-flex items-center h-9 rounded-md bg-background border border-border shadow-md gap-2 pr-3 pl-1 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
        >
          <span className="size-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center">
            <Bot className="size-4" aria-hidden="true" />
          </span>
          <span>Assistant IA</span>
        </Link>

        <Link
          href="/messages"
          onClick={() => setOpen(false)}
          className="inline-flex items-center h-9 rounded-md bg-background border border-border shadow-md gap-2 pr-3 pl-1 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
        >
          <span className="size-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center">
            <MessageCircle className="size-4" aria-hidden="true" />
          </span>
          <span>Messagerie</span>
        </Link>
      </div>

      {/* Main toggle button */}
      <button
        type="button"
        aria-label={open ? "Fermer le menu d'accès rapide" : "Ouvrir le menu d'accès rapide"}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center justify-center size-14 rounded-full shadow-xl border-0 text-white transition-transform ${open
            ? "bg-foreground rotate-90"
            : "bg-gradient-to-br from-primary to-secondary hover:scale-110"
          }`}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Sparkles className="size-5" aria-hidden="true" />}
      </button>
    </div>
  );
}
