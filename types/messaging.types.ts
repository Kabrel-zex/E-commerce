export type ConversationType = "PUBLIC_CHANNEL" | "PRIVATE_GROUP" | "DIRECT_MESSAGE";
export type MemberRole = "OWNER" | "ADMIN" | "MEMBER";

export interface Member {
  userId: string;
  displayName?: string;
  avatarUrl?: string;
  role: MemberRole;
  joinedAt: string;
  lastReadAt?: string;
  muted: boolean;
}

export interface Conversation {
  id: string;
  type: ConversationType;
  name?: string;
  slug?: string;
  description?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  lastMessagePreview?: string;
  lastMessageAt?: string;
  memberCount: number;
  unreadCount: number;
  members?: Member[];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  content: string;
  replyToId?: string;
  attachmentUrl?: string;
  attachmentType?: string;
  edited: boolean;
  deleted: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateConversationPayload {
  type: ConversationType;
  name?: string;
  description?: string;
  memberIds?: string[];
}

export interface SendMessagePayload {
  content: string;
  replyToId?: string;
  attachmentUrl?: string;
  attachmentType?: string;
}
