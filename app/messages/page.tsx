"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCheck,
  Hash,
  Lock,
  MessageCircle,
  Plus,
  Search,
  Send,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/stores/auth.store";
import { useConversation, useConversationList } from "@/hooks/use-messaging";
import { messagingApi } from "@/lib/api/messaging.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/types/messaging.types";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ConversationKind = "PUBLIC_CHANNEL" | "PRIVATE_GROUP" | "DIRECT_MESSAGE";

const KIND_META: Record<
  ConversationKind,
  { icon: React.ComponentType<{ className?: string }>; label: string }
> = {
  PUBLIC_CHANNEL: { icon: Hash, label: "Canal" },
  PRIVATE_GROUP: { icon: Users, label: "Groupe" },
  DIRECT_MESSAGE: { icon: Lock, label: "Direct" },
};

export default function MessagesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const activeId = params.get("c");
  const accessToken = useAuthStore((s) => s.accessToken);
  const user = useAuthStore((s) => s.user);
  const { conversations, channels, loading, error: listError, refresh } = useConversationList();
  const [search, setSearch] = useState("");
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    if (!accessToken) router.replace("/login?redirect=/messages");
  }, [accessToken, router]);

  const { mine, discover } = useMemo(() => {
    const mineIds = new Set(conversations.map((c) => c.id));
    return {
      mine: conversations,
      discover: channels.filter((c) => !mineIds.has(c.id)),
    };
  }, [conversations, channels]);

  const filterFn = (c: Conversation) => {
    if (!search) return true;
    const text = (c.name || c.lastMessagePreview || "").toLowerCase();
    return text.includes(search.toLowerCase());
  };

  return (
    <div className="bg-background flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Sidebar */}
      <aside className="bg-card flex w-80 shrink-0 flex-col border-r">
        <div className="space-y-3 border-b p-4">
          <div className="flex items-center justify-between">
            <h1 className="flex items-center gap-2 text-base font-semibold">
              <MessageCircle className="text-primary size-4" />
              Messagerie
            </h1>
            <Button
              size="icon-sm"
              variant="default"
              onClick={() => setShowNew(true)}
              aria-label="Nouvelle conversation"
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
          <div className="relative">
            <Search className="text-muted-foreground absolute left-2.5 top-1/2 size-4 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher…"
              className="pl-8"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          {loading && (
            <div className="space-y-2 p-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          )}

          {!loading && listError && (
            <div className="p-4 text-center">
              <p className="text-sm text-destructive">{listError}</p>
              <button
                onClick={refresh}
                className="mt-2 text-xs text-primary hover:underline"
              >
                Réessayer
              </button>
            </div>
          )}

          {!loading && !listError && mine.length > 0 && (
            <ConvSection title="Mes conversations">
              {mine.filter(filterFn).map((c) => (
                <ConvRow
                  key={c.id}
                  conversation={c}
                  active={c.id === activeId}
                  onClick={() => router.push(`/messages?c=${c.id}`)}
                />
              ))}
            </ConvSection>
          )}

          {!loading && discover.length > 0 && (
            <ConvSection title="Canaux publics">
              {discover.filter(filterFn).map((c) => (
                <ConvRow
                  key={c.id}
                  conversation={c}
                  active={c.id === activeId}
                  onClick={async () => {
                    try {
                      await messagingApi.join(c.id);
                      refresh();
                      router.push(`/messages?c=${c.id}`);
                    } catch (e: unknown) {
                      toast.error(parseApiError(e).message);
                    }
                  }}
                />
              ))}
            </ConvSection>
          )}

          {!loading && mine.length === 0 && discover.length === 0 && (
            <p className="text-muted-foreground p-6 text-center text-sm">
              Aucune conversation pour le moment.
            </p>
          )}
        </ScrollArea>

        <div className="text-muted-foreground flex items-center gap-2 border-t p-3 text-xs">
          <span
            className="bg-emerald-500 inline-block size-2 animate-pulse rounded-full"
            aria-hidden
          />
          Connecté&nbsp;:{" "}
          <span className="text-foreground font-medium">
            {user?.name ?? "—"}
          </span>
        </div>
      </aside>

      {/* Main thread */}
      <main className="flex flex-1 flex-col">
        {activeId ? (
          <ConversationThread conversationId={activeId} />
        ) : (
          <EmptyState onCreate={() => setShowNew(true)} />
        )}
      </main>

      <NewConversationModal
        open={showNew}
        onOpenChange={setShowNew}
        onCreated={(id) => {
          setShowNew(false);
          refresh();
          router.push(`/messages?c=${id}`);
        }}
      />
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

function ConvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-2 py-3">
      <p className="text-muted-foreground px-3 pb-1 text-xs font-medium uppercase tracking-wide">
        {title}
      </p>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  );
}

function ConvRow({
  conversation,
  active,
  onClick,
}: {
  conversation: Conversation;
  active: boolean;
  onClick: () => void;
}) {
  const kind = (conversation.type as ConversationKind) ?? "PRIVATE_GROUP";
  const Icon = KIND_META[kind].icon;
  const title =
    conversation.name ||
    (kind === "DIRECT_MESSAGE" ? "Message direct" : "Conversation");
  return (
    <li>
      <Button
        type="button"
        onClick={onClick}
        className={cn(
          "hover:bg-accent flex w-full items-start gap-2 rounded-md px-3 py-2 text-left transition-colors",
          active && "bg-accent",
        )}
      >
        <Icon className="text-muted-foreground mt-1 size-4 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium">{title}</span>
            {conversation.unreadCount > 0 && (
              <Badge className="h-5 min-w-5 rounded-full px-1.5 text-[10px]">
                {conversation.unreadCount}
              </Badge>
            )}
          </div>
          {conversation.lastMessagePreview && (
            <span className="text-muted-foreground block truncate text-xs">
              {conversation.lastMessagePreview}
            </span>
          )}
        </div>
      </Button>
    </li>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <div className="bg-primary/10 mb-4 flex size-20 items-center justify-center rounded-full">
        <MessageCircle className="text-primary size-10" />
      </div>
      <h2 className="text-xl font-bold">Bienvenue dans la messagerie</h2>
      <p className="text-muted-foreground mt-2 max-w-md text-sm">
        Sélectionnez une conversation à gauche ou créez un nouveau canal public,
        un groupe privé ou un message direct.
      </p>
      <Button onClick={onCreate} className="mt-6">
        <Plus className="size-4" /> Nouvelle conversation
      </Button>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

function ConversationThread({ conversationId }: { conversationId: string }) {
  const { conversation, messages, loading, connected, send, user } =
    useConversation(conversationId);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length]);

  const onSend = async () => {
    const content = draft.trim();
    if (!content) return;
    setDraft("");
    try {
      await send({ content });
    } catch (e: unknown) {
      toast.error(parseApiError(e).message);
    }
  };

  const kind = (conversation?.type as ConversationKind) ?? "PRIVATE_GROUP";
  const HeaderIcon = KIND_META[kind].icon;

  return (
    <>
      <header className="flex items-center justify-between border-b px-5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
            <HeaderIcon className="size-4" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold">
              {conversation?.name || "Message direct"}
            </h2>
            <p className="text-muted-foreground truncate text-xs">
              {conversation?.memberCount ?? 0} membre
              {(conversation?.memberCount ?? 0) > 1 ? "s" : ""} ·{" "}
              {connected ? (
                <span className="text-emerald-600">temps réel actif</span>
              ) : (
                <span className="text-amber-600">connexion…</span>
              )}
            </p>
          </div>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="bg-muted/30 flex-1 space-y-3 overflow-y-auto px-5 py-4"
        aria-live="polite"
      >
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-3/4" />
            ))}
          </div>
        ) : messages.length === 0 ? (
          <p className="text-muted-foreground py-12 text-center text-sm">
            Aucun message — soyez le premier à écrire !
          </p>
        ) : (
          messages.map((m) => {
            const mine = m.senderId === user?.id;
            const initials = (m.senderName ?? "?")
              .split(" ")
              .map((s) => s[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();
            return (
              <div
                key={m.id}
                className={cn(
                  "flex max-w-[80%] gap-2",
                  mine ? "ml-auto flex-row-reverse" : "",
                )}
              >
                {!mine && (
                  <Avatar className="size-8 shrink-0">
                    <AvatarFallback className="text-xs">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "flex flex-col gap-1",
                    mine ? "items-end" : "items-start",
                  )}
                >
                  {!mine && (
                    <span className="text-muted-foreground text-xs">
                      {m.senderName || "Utilisateur"}
                    </span>
                  )}
                  <div
                    className={cn(
                      "rounded-2xl px-3.5 py-2 text-sm",
                      mine
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border",
                      m.deleted && "italic opacity-60",
                    )}
                  >
                    {m.deleted ? "(message supprimé)" : m.content}
                  </div>
                  <div className="text-muted-foreground flex items-center gap-1 text-[10px]">
                    {new Date(m.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {mine && <CheckCheck className="size-3" aria-hidden />}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <footer className="border-t p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
          className="flex items-end gap-2"
          noValidate
        >
          <Label htmlFor="msg-input" className="sr-only">
            Message
          </Label>
          <Textarea
            id="msg-input"
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder="Écrire un message…"
            className="min-h-9 resize-none"
          />
          <Button type="submit" disabled={!draft.trim()}>
            <Send className="size-4" /> Envoyer
          </Button>
        </form>
      </footer>
    </>
  );
}

// ────────────────────────────────────────────────────────────────────────────

function NewConversationModal({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (id: string) => void;
}) {
  const currentUser = useAuthStore((s) => s.user);
  const [type, setType] = useState<ConversationKind>("PUBLIC_CHANNEL");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [memberIdsInput, setMemberIdsInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const memberIds = memberIdsInput
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);

      let res;
      if (type === "DIRECT_MESSAGE") {
        // Backend expects participant1Id and participant2Id as @RequestParam
        const recipientId = memberIds[0];
        if (!recipientId) {
          setError("Veuillez saisir l'ID de l'utilisateur destinataire.");
          setLoading(false);
          return;
        }
        if (!currentUser?.id) {
          setError("Vous devez être connecté pour envoyer un message direct.");
          setLoading(false);
          return;
        }
        res = await messagingApi.createDM(currentUser.id, recipientId);
      } else {
        res = await messagingApi.create({
          type,
          name,
          description,
          memberIds,
        });
      }
      onCreated(res.data.id);
    } catch (e: unknown) {
      setError(parseApiError(e).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nouvelle conversation</DialogTitle>
          <DialogDescription>
            Créez un canal public, un groupe privé ou un message direct.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Type</Label>
            <div className="bg-muted text-muted-foreground inline-flex w-full items-center justify-stretch rounded-md p-1">
              {(
                [
                  "PUBLIC_CHANNEL",
                  "PRIVATE_GROUP",
                  "DIRECT_MESSAGE",
                ] as ConversationKind[]
              ).map((t) => (
                <Button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={cn(
                    "flex-1 rounded-sm px-3 py-1.5 text-center text-sm font-medium transition-colors",
                    type === t
                      ? "bg-background text-foreground shadow-sm"
                      : "hover:text-foreground",
                  )}
                >
                  {KIND_META[t].label}
                </Button>
              ))}
            </div>
          </div>

          {type !== "DIRECT_MESSAGE" && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="name">Nom</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    type === "PUBLIC_CHANNEL"
                      ? "ex: general"
                      : "ex: équipe-marketing"
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea
                  id="desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </>
          )}

          <div className="grid gap-2">
            <Label htmlFor="members">
              {type === "DIRECT_MESSAGE"
                ? "ID utilisateur destinataire"
                : "IDs membres (optionnel)"}
            </Label>
            <Input
              id="members"
              value={memberIdsInput}
              onChange={(e) => setMemberIdsInput(e.target.value)}
              placeholder="uuid-1, uuid-2…"
            />
            <p className="text-muted-foreground text-xs">
              UUID séparés par des virgules.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-destructive text-sm">
              {error}
            </p>
          )}
        </div>

        <Separator />

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={submit} disabled={loading}>
            {loading ? (
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              "Créer"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
