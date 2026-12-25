import type { ManagedUser } from "./managed-users";

export type UserRole = "admin" | "user";

export const userRoleLabels: Record<UserRole, string> = {
  admin: "Administrator",
  user: "User",
};

/** The auth server stores the roles of a user as one comma-separated text. */
export function userRole({ role }: ManagedUser): UserRole {
  return role?.split(",").includes("admin") ? "admin" : "user";
}
