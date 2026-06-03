"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "0", role: "assistant", content: "Bonjour ! Je suis l'assistant ShopConnect. Comment puis-je vous aider ?", timestamp: new Date().toISOString() },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input.trim(), timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Merci pour votre question ! Je recherche les informations dans notre catalogue...",
        timestamp: new Date().toISOString(),
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="size-5 text-primary" aria-hidden="true" />
        <h1 className="text-xl font-bold">Assistant IA ShopConnect</h1>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm h-[60vh] flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div
                  aria-hidden="true"
                  className="size-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0"
                >
                  <Bot className="size-4 text-primary" />
                </div>
              )}
              <div
                className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "bg-muted rounded-tl-sm"
                  }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div
                  aria-hidden="true"
                  className="size-7 rounded-full bg-muted flex items-center justify-center shrink-0"
                >
                  <User className="size-4" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-2">
              <div
                aria-hidden="true"
                className="size-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0"
              >
                <Bot className="size-4 text-primary" />
              </div>
              <div
                role="status"
                aria-label="L'assistant rédige une réponse"
                className="bg-muted px-4 py-2 rounded-2xl rounded-tl-sm flex gap-1"
              >
                <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
                <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
                <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce" />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className="border-t p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
            aria-label="Envoyer un message à l'assistant"
          >
            <Input
              type="text"
              placeholder="Pose ta question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Message"
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full"
              disabled={!input.trim() || isTyping}
              aria-label="Envoyer le message"
            >
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
