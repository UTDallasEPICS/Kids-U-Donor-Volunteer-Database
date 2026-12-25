/** Must stay in sync with qa/test-data/auth/*.json emails (do not import from qa/ in seed). */
export const QA_VOLUNTEER_EMAIL = "qa-volunteer@kids-u.org";
export const QA_ADMIN_EMAIL = "qa-admin@kids-u.org";
export const QA_SUPER_ADMIN_EMAIL = "qa-superadmin@kids-u.org";

export const SEED_ENV_PASSWORD_KEYS = {
  volunteer: "SEED_VOLUNTEER_PASSWORD",
  admin: "SEED_ADMIN_PASSWORD",
  superAdmin: "SEED_SUPER_ADMIN_PASSWORD",
} as const;