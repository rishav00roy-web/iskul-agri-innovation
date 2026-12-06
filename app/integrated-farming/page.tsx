import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/agricultural-education/" } };
export default function Page() { return <Moved to="/agricultural-education/" title="Agricultural Training" />; }
