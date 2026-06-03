import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";

export const notificationsApi = {
  list: (userId: string, params?: { page?: number; size?: number }) =>
    apiClient.get(API_ENDPOINTS.NOTIFICATIONS.LIST(userId), { params }),
  markAsRead: (id: string) =>
    apiClient.patch(API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id)),
  markAllAsRead: (userId: string) =>
    apiClient.patch(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ(userId)),
  unreadCount: (userId: string) =>
    apiClient.get<{ count: number }>(
      API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT(userId),
    ),
};
