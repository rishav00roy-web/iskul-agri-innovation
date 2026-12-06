import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/livestock-farming/" } };
export default function Page() { return <Moved to="/livestock-farming/" title="ISKUL Livestock Farming" />; }
