import { Btn, PageHead } from "@/components/ui";

/** Old address kept for hosts that ignore vercel.json: sends visitors to the new page. */
export default function Moved({ to, title }: { to: string; title: string }) {
  return (<>
    <meta httpEquiv="refresh" content={`0; url=${to}`} />
    <PageHead title="This page has moved" sub={`${title} is now at a new address.`} />
    <section className="sec"><div className="wrap"><Btn href={to}>Go to {title}</Btn></div></section>
  </>);
}
