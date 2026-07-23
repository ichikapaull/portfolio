export const siteConfig = {
  name: "Ilyas Dal",
  title: "Product-Minded Full-Stack Developer",
  specialization: "AI, Automation, Web Products, and Digital Systems",
  description:
    "I build software around real problems—from AI-assisted products and business automation to full-stack platforms and infrastructure.",
  email: "ilyasdal@proton.me",
  availability: "Available for selected freelance projects.",
  contactPrompt:
    "Have a problem worth solving? Tell me what is not working yet.",
} as const;

export const primaryNavigation = [
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const secondaryNavigation = [
  { href: "/now", label: "Now" },
  { href: "/resume", label: "Resume" },
  { href: "/uses", label: "Uses" },
  { href: "/stackon", label: "StackON" },
  { href: "/privacy", label: "Privacy" },
  { href: "/comment-policy", label: "Comment policy" },
] as const;

export const supportedLocales = ["en", "tr"] as const;
export const defaultLocale = "en" as const;

export function getEnabledLocales() {
  const requested = (process.env.ENABLED_LOCALES ?? "en")
    .split(",")
    .map((locale) => locale.trim())
    .filter((locale): locale is (typeof supportedLocales)[number] =>
      supportedLocales.includes(locale as (typeof supportedLocales)[number]),
    );

  return requested.length > 0 ? [...new Set(requested)] : [defaultLocale];
}
