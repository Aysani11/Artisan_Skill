export const BRAND_NAME = "ProHand";
export const CONTACT_EMAIL = "support@prohand.ng";

export const ROLES = {
  CUSTOMER: "customer",
  ARTISAN: "artisan",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
