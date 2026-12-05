import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/register/education-institute/" } };
export default function Page() { return <Moved to="/register/education-institute/" title="Education Institute Registration" />; }
