import type { Role } from "@/types/auth.types";

export const ROLE_LABELS: Record<Role, string> = {
  GUEST: "Visiteur",
  B2C_BUYER: "Client",
  B2B_BUYER: "Client B2B",
  VENDOR: "Vendeur",
  ADMIN: "Administrateur",
  SUPER_ADMIN: "Super Administrateur",
};

export const ROLE_HIERARCHY: Record<Role, number> = {
  GUEST: 0,
  B2C_BUYER: 1,
  B2B_BUYER: 2,
  VENDOR: 3,
  ADMIN: 4,
  SUPER_ADMIN: 5,
};

export const PROTECTED_ROUTES: Record<string, Role[]> = {
  "/account": ["B2C_BUYER", "B2B_BUYER", "VENDOR", "ADMIN", "SUPER_ADMIN"],
  "/b2b": ["B2B_BUYER", "ADMIN", "SUPER_ADMIN"],
  "/seller": ["VENDOR", "ADMIN", "SUPER_ADMIN"],
  "/admin": ["ADMIN", "SUPER_ADMIN"],
};
