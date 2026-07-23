import type { CollectionConfig } from "payload";

import { isAdmin, isAdminField } from "@/payload/access/admin";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    },
  },
  admin: {
    useAsTitle: "email",
  },
  access: {
    create: async ({ req }) => {
      if ((req.user as { role?: string } | null)?.role === "admin") return true;
      if (process.env.ALLOW_FIRST_ADMIN_BOOTSTRAP !== "true") return false;

      const existingUsers = await req.payload.count({
        collection: "users",
        overrideAccess: true,
      });

      return existingUsers.totalDocs === 0;
    },
    delete: isAdmin,
    read: isAdmin,
    update: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true, maxLength: 120 },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "admin",
      options: [{ label: "Administrator", value: "admin" }],
      access: { update: isAdminField },
    },
  ],
  timestamps: true,
};
