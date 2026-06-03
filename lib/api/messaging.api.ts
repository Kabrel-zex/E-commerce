import apiClient from "./client";
import type {
  Conversation,
  CreateConversationPayload,
  Message,
  SendMessagePayload,
} from "@/types/messaging.types";
import type { PaginatedResponse } from "@/types/api.types";

const BASE = "/api/v1/messaging";

export const messagingApi = {
  // ── Conversations ──────────────────────────────────────────────────────
  myConversations: () =>
    apiClient.get<Conversation[]>(`${BASE}/conversations/me`),

  publicChannels: () =>
    apiClient.get<Conversation[]>(`${BASE}/conversations/channels`),

  get: (id: string) =>
    apiClient.get<Conversation>(`${BASE}/conversations/${id}`),

  // Creates a direct-message conversation.
  // The backend expects participant IDs as @RequestParam, not in the body.
  createDM: (participant1Id: string, participant2Id: string) =>
    apiClient.post<Conversation>(`${BASE}/conversations`, null, {
      params: { participant1Id, participant2Id },
    }),

  // Creates a group conversation or public channel (body-based).
  create: (payload: CreateConversationPayload) =>
    apiClient.post<Conversation>(`${BASE}/conversations`, payload),

  join: (id: string) =>
    apiClient.post<void>(`${BASE}/conversations/${id}/join`),

  leave: (id: string) =>
    apiClient.post<void>(`${BASE}/conversations/${id}/leave`),

  markRead: (id: string) =>
    apiClient.post<void>(`${BASE}/conversations/${id}/read`),

  // ── Messages ───────────────────────────────────────────────────────────
  history: (
    conversationId: string,
    params?: { page?: number; size?: number },
  ) =>
    apiClient.get<PaginatedResponse<Message>>(
      `${BASE}/conversations/${conversationId}/messages`,
      { params },
    ),

  send: (conversationId: string, payload: SendMessagePayload) =>
    apiClient.post<Message>(
      `${BASE}/conversations/${conversationId}/messages`,
      payload,
    ),

  deleteMessage: (conversationId: string, messageId: string) =>
    apiClient.delete<void>(
      `${BASE}/conversations/${conversationId}/messages/${messageId}`,
    ),
};
