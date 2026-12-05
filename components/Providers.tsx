"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { agriTheme } from "../theme/agri";

/** Astryx theme (ISKUL AGRI brand) and Next.js links for every Astryx component. */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Theme theme={agriTheme}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
