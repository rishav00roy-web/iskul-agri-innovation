import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/register/institution/" } };
export default function Page() { return <Moved to="/register/institution/" title="Institution Registration" />; }
