import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/institution-management/" } };
export default function Page() { return <Moved to="/institution-management/" title="Institutions and LIOS Procurement" />; }
