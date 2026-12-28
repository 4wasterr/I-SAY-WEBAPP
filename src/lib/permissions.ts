import type { UserRole } from "@/features/users/schema";

export type Permission =
  | "users:read"
  | "users:manage"
  | "roles:assign"
  | "courses:read"
  | "courses:manage"
  | "tracking:read"
  | "tracking:export"
  | "aliases:read"
  | "aliases:manage"
  | "boxes:manage"
  | "audit:read";

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  admin: [
    "users:read",
    "users:manage",
    "roles:assign",
    "courses:read",
    "courses:manage",
    "tracking:read",
    "tracking:export",
    "aliases:read",
    "aliases:manage",
    "boxes:manage",
    "audit:read",
  ],
  instructor: ["courses:read", "tracking:read", "aliases:read"],
  student: ["courses:read"],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function assertPermission(role: UserRole, permission: Permission): void {
  if (!hasPermission(role, permission)) {
    throw new Error(`Role "${role}" lacks required permission "${permission}".`);
  }
}
