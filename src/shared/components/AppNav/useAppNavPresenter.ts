"use client";

import { usePathname } from "next/navigation";

const links = [
  { href: "/courses", label: "Courses", match: (path: string) => path === "/" || path.startsWith("/courses") },
  { href: "/settings", label: "Settings", match: (path: string) => path.startsWith("/settings") },
];

export function useAppNavPresenter() {
  const pathname = usePathname();
  return links.map((link) => ({ ...link, active: link.match(pathname) }));
}
