"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The public site's header, footer, chat and enquiry chip. Left out of the private admin pages. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return usePathname()?.startsWith("/admin") ? null : <>{children}</>;
}
