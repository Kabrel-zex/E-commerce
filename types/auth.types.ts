export type Role =
  | "GUEST"
  | "B2C_BUYER"
  | "B2B_BUYER"
  | "VENDOR"
  | "ADMIN"
  | "SUPER_ADMIN";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  name: string;
  phone?: string;
  role: Role;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  name: string;
  phone?: string;
  role: "B2C_BUYER" | "B2B_BUYER" | "VENDOR";
}

export interface RegisterB2BRequest extends RegisterRequest {
  companyName: string;
  siren: string;
  siret: string;
  iban: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  token: string;
}

export interface TwoFactorRequest {
  code: string;
}

export interface Session {
  id: string;
  device: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface OAuthCallbackRequest {
  code: string;
}

export type OAuthProvider = "google" | "facebook" | "github";
