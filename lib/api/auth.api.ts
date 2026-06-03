import apiClient from "./client";
import { API_ENDPOINTS } from "@/lib/constants/api-endpoints";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  TwoFactorRequest,
  User,
  Session,
  VerifyEmailRequest,
} from "@/types/auth.types";

export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, data),

  register: (data: RegisterRequest) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data),

  refresh: (refreshToken: string) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken }),

  logout: () => apiClient.post(API_ENDPOINTS.AUTH.LOGOUT),

  forgotPassword: (data: ForgotPasswordRequest) =>
    apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data),

  resetPassword: (data: ResetPasswordRequest) =>
    apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data),

  verifyEmail: (token: string) =>
    apiClient.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { token }),

  resendOtp: (email: string) =>
    apiClient.post(API_ENDPOINTS.AUTH.RESEND_OTP, { email }),

  enable2FA: () =>
    apiClient.post<{ qrCodeUrl: string; secret: string }>(
      API_ENDPOINTS.AUTH.ENABLE_2FA,
    ),

  verify2FA: (data: TwoFactorRequest) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.VERIFY_2FA, data),

  disable2FA: (code: string) =>
    apiClient.post(API_ENDPOINTS.AUTH.DISABLE_2FA, { code }),

  getProfile: () => apiClient.get<User>(API_ENDPOINTS.ACCOUNT.PROFILE),

  updateProfile: (data: Partial<User>) =>
    apiClient.patch<User>(API_ENDPOINTS.ACCOUNT.UPDATE_PROFILE, data),

  getSessions: () => apiClient.get<Session[]>(API_ENDPOINTS.ACCOUNT.SESSIONS),

  revokeSession: (id: string) =>
    apiClient.delete(API_ENDPOINTS.ACCOUNT.REVOKE_SESSION(id)),

  getAddresses: () => apiClient.get(API_ENDPOINTS.ACCOUNT.ADDRESSES),

  addAddress: (data: unknown) =>
    apiClient.post(API_ENDPOINTS.ACCOUNT.ADDRESSES, data),

  updateAddress: (id: string, data: unknown) =>
    apiClient.patch(API_ENDPOINTS.ACCOUNT.ADDRESS(id), data),

  deleteAddress: (id: string) =>
    apiClient.delete(API_ENDPOINTS.ACCOUNT.ADDRESS(id)),

  // OAuth
  googleCallback: (code: string) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.OAUTH.GOOGLE_CALLBACK, null, {
      params: { code },
    }),

  facebookCallback: (code: string) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.OAUTH.FACEBOOK_CALLBACK, null, {
      params: { code },
    }),

  githubCallback: (code: string) =>
    apiClient.post<AuthResponse>(API_ENDPOINTS.OAUTH.GITHUB_CALLBACK, null, {
      params: { code },
    }),
};
