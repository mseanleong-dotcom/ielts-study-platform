"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * The top bar, left out on the welcome page ("/"), which has its own logo and buttons.
 * Decided by the current path, not by CSS on the page: with cacheComponents, Next keeps
 * pages you have left in the DOM (hidden), so a CSS rule keyed on the welcome page's markup
 * would still match after you navigate away.
 */
export function SiteHeader({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <header className="site">{children}</header>;
}
