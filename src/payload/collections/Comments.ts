import type { CollectionConfig } from "payload";

import { isAdmin, isAdminField } from "@/payload/access/admin";
import { approvedOrAdmin } from "@/payload/access/publication";

export const Comments: CollectionConfig = {
  slug: "comments",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: approvedOrAdmin,
    update: isAdmin,
  },
  admin: {
    useAsTitle: "displayName",
    defaultColumns: ["displayName", "post", "status", "createdAt"],
  },
  fields: [
    {
      name: "post",
      type: "relationship",
      relationTo: "posts",
      required: true,
      index: true,
    },
    {
      name: "displayName",
      type: "text",
      required: true,
      minLength: 2,
      maxLength: 60,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
      minLength: 2,
      maxLength: 1600,
    },
    {
      name: "locale",
      type: "select",
      required: true,
      options: ["en", "tr"],
      index: true,
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "pending",
      options: ["pending", "approved", "rejected", "spam"],
      index: true,
    },
    {
      name: "abuseDigest",
      type: "text",
      hidden: true,
      access: {
        read: isAdminField,
        create: isAdminField,
        update: isAdminField,
      },
    },
    {
      name: "abuseDigestVersion",
      type: "text",
      hidden: true,
      access: {
        read: isAdminField,
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) =>
        data.status === "approved"
          ? { ...data, abuseDigest: null, abuseDigestVersion: null }
          : data,
    ],
  },
  timestamps: true,
};
