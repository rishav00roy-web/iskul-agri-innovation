import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/kitchen-garden/" } };
export default function Page() { return <Moved to="/kitchen-garden/" title="Student Kitchen Garden Programme" />; }
