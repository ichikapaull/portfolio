import type { Access, FieldAccess } from "payload";

type RoleUser = { role?: string | null };

export const isAdmin: Access = ({ req }) =>
  Boolean((req.user as RoleUser | null)?.role === "admin");

export const isAdminField: FieldAccess = ({ req }) =>
  Boolean((req.user as RoleUser | null)?.role === "admin");

export const adminOnly = {
  create: isAdmin,
  delete: isAdmin,
  read: isAdmin,
  update: isAdmin,
};
