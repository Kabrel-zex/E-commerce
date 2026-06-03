"use client";

import { Client, IFrame, IMessage, StompSubscription } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import type {
  ConversationType,
  Message,
  SendMessagePayload,
} from "@/types/messaging.types";

/** Resolves the WebSocket base URL from the public API URL. */
function getWsUrl(): string {
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  return apiUrl.replace(/\/$/, "") + "/ws-messaging";
}

export type IncomingMessageHandler = (msg: Message) => void;
export type SystemEventHandler = (event: {
  type: string;
  messageId?: string;
  conversationId?: string;
}) => void;

interface Subscription {
  destination: string;
  handler: IncomingMessageHandler | SystemEventHandler;
  sub: StompSubscription;
}

/**
 * Singleton STOMP client for the messaging service.
 *
 *   • Public channels  ⇒ subscribe to `/topic/channel.{conversationId}`
 *   • Group / DM       ⇒ subscribe to `/user/queue/messages`
 */
class MessagingWebSocket {
  private client: Client | null = null;
  private subs = new Map<string, Subscription>();
  private connectingPromise: Promise<void> | null = null;
  private token: string | null = null;

  connect(token: string): Promise<void> {
    if (this.client?.connected && this.token === token) return Promise.resolve();
    if (this.connectingPromise) return this.connectingPromise;
    this.token = token;

    this.client = new Client({
      webSocketFactory: () => new SockJS(getWsUrl()),
      connectHeaders: { Authorization: `Bearer ${token}` },
      reconnectDelay: 4000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      debug: () => {},
    });

    this.connectingPromise = new Promise((resolve, reject) => {
      this.client!.onConnect = () => {
        this.connectingPromise = null;
        resolve();
      };
      this.client!.onStompError = (frame: IFrame) => {
        this.connectingPromise = null;
        reject(new Error(frame.headers["message"] || "STOMP error"));
      };
      this.client!.onWebSocketError = (evt) => {
        this.connectingPromise = null;
        reject(evt);
      };
      this.client!.activate();
    });

    return this.connectingPromise;
  }

  disconnect(): void {
    this.subs.forEach((s) => s.sub.unsubscribe());
    this.subs.clear();
    this.client?.deactivate();
    this.client = null;
    this.token = null;
  }

  /** Subscribe to a public channel topic. */
  subscribeChannel(conversationId: string, onMessage: IncomingMessageHandler): () => void {
    return this.subscribe(`/topic/channel.${conversationId}`, onMessage);
  }

  /** Subscribe to a group conversation topic (broadcasts shared). */
  subscribeConversation(conversationId: string, onMessage: IncomingMessageHandler): () => void {
    return this.subscribe(`/topic/conversation.${conversationId}`, onMessage);
  }

  /** Subscribe to the private queue (DMs & group messages targeted to this user). */
  subscribePrivate(onMessage: IncomingMessageHandler): () => void {
    return this.subscribe(`/user/queue/messages`, onMessage);
  }

  /** Publish a message to a conversation through the STOMP application destination. */
  sendMessage(
    conversationId: string,
    payload: SendMessagePayload,
    _kind: ConversationType = "PUBLIC_CHANNEL",
  ): void {
    if (!this.client?.connected) {
      throw new Error("WebSocket not connected");
    }
    this.client.publish({
      destination: `/app/conversation.${conversationId}.send`,
      body: JSON.stringify(payload),
    });
  }

  private subscribe(destination: string, handler: IncomingMessageHandler | SystemEventHandler): () => void {
    if (!this.client?.connected) {
      throw new Error("WebSocket not connected — call connect() first");
    }
    const sub = this.client.subscribe(destination, (m: IMessage) => {
      try {
        const body = JSON.parse(m.body);
        (handler as (b: unknown) => void)(body);
      } catch {
        /* ignore non-JSON frames */
      }
    });
    const key = `${destination}-${Math.random().toString(36).slice(2)}`;
    this.subs.set(key, { destination, handler, sub });
    return () => {
      sub.unsubscribe();
      this.subs.delete(key);
    };
  }
}

export const messagingWs = new MessagingWebSocket();
