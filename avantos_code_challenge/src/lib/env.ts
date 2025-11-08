export const ENV = {
  API_BASE: process.env.NEXT_PUBLIC_API_BASE || "",
  ORG: process.env.NEXT_PUBLIC_ORG || "",
  BLUEPRINT: process.env.NEXT_PUBLIC_BLUEPRINT || "",
} as const;
