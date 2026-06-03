"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { messagingApi } from "@/lib/api/messaging.api";
import { messagingWs } from "@/lib/ws/messaging-ws";
import type {
  Conversation,
  Message,
  SendMessagePayload,
} from "@/types/messaging.types";

/**
 * Hook orchestrating REST history + STOMP live updates for one conversation.
 * Returns the message timeline (ascending), sender helpers and connection state.
 */
export function useConversation(conversationId: string | null) {
  const accessToken = useAuthStore((s) => s.accessToken);
  const user = useAuthStore((s) => s.user);

  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const subRef = useRef<(() => void) | null>(null);

  // Load history + meta when conversation changes.
  useEffect(() => {
    if (!conversationId) return;
    setLoading(true);
    setError(null);

    Promise.all([
      messagingApi.get(conversationId),
      messagingApi.history(conversationId, { page: 0, size: 50 }),
    ])
      .then(([meta, history]) => {
        setConversation(meta.data);
        // backend returns newest-first; reverse for chronological display
        setMessages([...history.data.content].reverse());
      })
      .catch((e) => setError(e?.message ?? "Failed to load conversation"))
      .finally(() => setLoading(false));
  }, [conversationId]);

  // Subscribe to live updates.
  useEffect(() => {
    if (!conversationId || !accessToken) return;
    let cancelled = false;

    messagingWs
      .connect(accessToken)
      .then(() => {
        if (cancelled) return;
        setConnected(true);

        const handler = (msg: Message) => {
          if (msg.conversationId !== conversationId) return;
          setMessages((prev) =>
            prev.some((m) => m.id === msg.id) ? prev : [...prev, msg],
          );
        };

        const isChannel = conversation?.type === "PUBLIC_CHANNEL";
        const unsubscribe = isChannel
          ? messagingWs.subscribeChannel(conversationId, handler)
          : messagingWs.subscribePrivate(handler);
        subRef.current = unsubscribe;
      })
      .catch((e) => setError(e?.message ?? "WebSocket connection failed"));

    return () => {
      cancelled = true;
      subRef.current?.();
      subRef.current = null;
    };
  }, [conversationId, accessToken, conversation?.type]);

  // Mark as read whenever new messages appear.
  useEffect(() => {
    if (!conversationId) return;
    const t = setTimeout(() => {
      messagingApi.markRead(conversationId).catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [conversationId, messages.length]);

  const send = useCallback(
    async (payload: SendMessagePayload) => {
      if (!conversationId) return;
      // Optimistic UI fallback via REST (also broadcasts via STOMP from server).
      try {
        const res = await messagingApi.send(conversationId, payload);
        setMessages((prev) =>
          prev.some((m) => m.id === res.data.id) ? prev : [...prev, res.data],
        );
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Failed to send";
        setError(msg);
      }
    },
    [conversationId],
  );

  return {
    user,
    conversation,
    messages,
    loading,
    connected,
    error,
    send,
  };
}

export function useConversationList() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [channels, setChannels] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.allSettled([
      messagingApi.myConversations(),
      messagingApi.publicChannels(),
    ])
      .then(([mineResult, pubResult]) => {
        if (mineResult.status === "fulfilled") {
          setConversations(mineResult.value.data);
        }
        if (pubResult.status === "fulfilled") {
          setChannels(pubResult.value.data);
        }
        // Show error only if both requests fail
        if (
          mineResult.status === "rejected" &&
          pubResult.status === "rejected"
        ) {
          const err = mineResult.reason;
          setError(
            err instanceof Error
              ? err.message
              : "Impossible de charger les conversations",
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { conversations, channels, loading, error, refresh };
}
