import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/dashboards/institution/" } };
export default function Page() { return <Moved to="/dashboards/institution/" title="Education Institute Dashboard" />; }
