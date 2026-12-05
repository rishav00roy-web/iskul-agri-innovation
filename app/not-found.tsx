import type { Metadata } from "next";
import { Btn, PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (<><PageHead title="Page not found" sub="That page does not exist or has moved." /><section className="sec"><div className="wrap"><Btn href="/">Back to home</Btn> <Btn href="/register/" tone="dark">Registration forms</Btn></div></section></>);
}
