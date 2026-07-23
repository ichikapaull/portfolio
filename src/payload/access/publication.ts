import type { Access, Where } from "payload";

type RoleUser = { role?: string | null };

export const publishedOrAdmin: Access = ({ req }) => {
  if ((req.user as RoleUser | null)?.role === "admin") return true;

  const requestedLocale = req.locale === "tr" ? "tr" : "en";

  const where: Where = {
    and: [
      { _status: { equals: "published" } },
      { readyLocales: { contains: requestedLocale } },
    ],
  };

  return where;
};

export const publishedPostOrAdmin: Access = ({ req }) => {
  if ((req.user as RoleUser | null)?.role === "admin") return true;

  const requestedLocale = req.locale === "tr" ? "tr" : "en";

  const where: Where = {
    and: [
      { _status: { equals: "published" } },
      { readyLocales: { contains: requestedLocale } },
      { publishedAt: { less_than_equal: new Date().toISOString() } },
    ],
  };

  return where;
};

export const approvedOrAdmin: Access = ({ req }) => {
  if ((req.user as RoleUser | null)?.role === "admin") return true;

  return {
    status: {
      equals: "approved",
    },
  };
};
