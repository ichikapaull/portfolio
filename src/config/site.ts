export const siteConfig = {
  name: "Ilyas Dal",
  title: "Ürün Odaklı Full-Stack Geliştirici",
  specialization: "Yapay zekâ, otomasyon, web ürünleri ve dijital sistemler",
  description:
    "Gerçek problemler etrafında çalışan dijital ürünler geliştiriyorum: yapay zekâ destekli ürünlerden iş otomasyonuna, full-stack platformlardan altyapıya.",
  email: "ilyasdal@proton.me",
  availability: "Seçili freelance projeler için müsait.",
  contactPrompt:
    "Çözülmeye değer bir problemin mi var? Henüz neyin çalışmadığını anlat.",
} as const;

export const primaryNavigation = [
  { href: "/projects", label: "Projeler" },
  { href: "/services", label: "Hizmetler" },
  { href: "/writing", label: "Yazılar" },
  { href: "/about", label: "Hakkımda" },
  { href: "/contact", label: "İletişim" },
] as const;

export const secondaryNavigation = [
  { href: "/now", label: "Şimdi" },
  { href: "/resume", label: "Özgeçmiş" },
  { href: "/uses", label: "Kullandıklarım" },
  { href: "/stackon", label: "StackON" },
  { href: "/privacy", label: "Gizlilik" },
  { href: "/comment-policy", label: "Yorum ilkeleri" },
] as const;

export const supportedLocales = ["en", "tr"] as const;
export const defaultLocale = "tr" as const;

export function getEnabledLocales() {
  const requested = (process.env.ENABLED_LOCALES ?? "tr")
    .split(",")
    .map((locale) => locale.trim())
    .filter((locale): locale is (typeof supportedLocales)[number] =>
      supportedLocales.includes(locale as (typeof supportedLocales)[number]),
    );

  return requested.length > 0 ? [...new Set(requested)] : [defaultLocale];
}
