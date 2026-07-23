"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function NavLink({ href, children, className, onClick }: Props) {
  const pathname = usePathname();
  const current =
    pathname === href ||
    (href.split("/").length > 2 && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
