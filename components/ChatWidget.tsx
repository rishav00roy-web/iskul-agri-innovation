"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MAX_CHARS = 500;
const MAX_USER = 10;
const SUGGEST = ["What is AGRIKUL?", "How does the student kitchen garden work?", "Are investment returns guaranteed?", "Who owns the programme?"];
type Msg = { role: "user" | "assistant"; content: string; err?: boolean };

/** Floating AI assistant. Conversations live only in this component's state: nothing is stored. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const userCount = msgs.filter((m) => m.role === "user").length;
  const full = userCount >= MAX_USER;

  // Focus the box on open and again after each reply (the box is disabled while waiting, which drops focus).
  useEffect(() => { if (open && !busy) area.current?.focus(); }, [open, busy]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs, busy]);
  useEffect(() => () => abort.current?.abort(), []);
  // On phones the panel fills the screen, so stop the page behind it from scrolling.
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width:560px)").matches) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function close() { setOpen(false); btn.current?.focus(); }

  async function send(q: string) {
    const content = q.trim();
    if (!content || busy || full) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next); setText(""); setBusy(true);
    const ctrl = new AbortController(); abort.current = ctrl;
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch("/api/chat/", {
        method: "POST", signal: ctrl.signal, headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => !m.err).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reply) setMsgs([...next, { role: "assistant", content: data.reply }]);
      else setMsgs([...next, { role: "assistant", err: true, content: data.message || "Sorry, something went wrong. Please try again, or use the contact page." }]);
    } catch {
      setMsgs([...next, { role: "assistant", err: true, content: "I could not reach the assistant. Check your connection and try again, or use the contact page." }]);
    } finally { clearTimeout(timer); setBusy(false); }
  }

  return (
    <aside aria-label="Site assistant" className={open ? "cw open" : "cw"}>
      {open && (
        <div className="cw_panel" role="dialog" aria-label="AGRIKUL assistant" onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } }}>
          <div className="cw_head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cw_av" src="/images/chat-avatar-64.webp" srcSet="/images/chat-avatar-64.webp 1x, /images/chat-avatar-128.webp 2x" width={44} height={44} alt="" />
            <div className="cw_ht"><b>AGRIKUL Assistant</b><span>AI assistant. It can make mistakes.</span></div>
            <button type="button" className="cw_x" onClick={close} aria-label="Close assistant">&times;</button>
          </div>
          <div className="cw_log" ref={log} role="log" aria-live="polite" aria-relevant="additions" tabIndex={0} aria-label="Conversation">
            <p className="cw_msg bot">Hello! I can answer questions about AGRIKUL and ISKUL INDIA. Please do not share Aadhaar numbers, passwords, bank details or other personal data here.</p>
            {msgs.length === 0 && (
              <div className="cw_sug">{SUGGEST.map((s) => <button type="button" key={s} onClick={() => send(s)} disabled={busy}>{s}</button>)}</div>
            )}
            {msgs.map((m, i) => <p key={i} className={`cw_msg ${m.role === "user" ? "me" : "bot"}${m.err ? " err" : ""}`}><span className="sr">{m.role === "user" ? "You: " : "Assistant: "}</span>{m.content}</p>)}
            {busy && <p className="cw_msg bot" role="status"><span className="cw_dots" aria-hidden="true"><i /><i /><i /></span><span className="sr">The assistant is typing</span></p>}
          </div>
          {full ? (
            <div className="cw_foot"><p>This chat has reached its limit.</p><button type="button" className="cw_new" onClick={() => setMsgs([])}>Start a new chat</button></div>
          ) : (
            <form className="cw_foot" onSubmit={(e) => { e.preventDefault(); send(text); }}>
              <label htmlFor="cw_in" className="sr">Your question</label>
              <textarea id="cw_in" ref={area} value={text} rows={2} maxLength={MAX_CHARS} placeholder="Ask a question" disabled={busy}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(text); } }} />
              <button type="submit" disabled={busy || !text.trim()}>Send</button>
            </form>
          )}
          <p className="cw_note">Not financial or legal advice. For anything else, see the <Link href="/contact/" onClick={() => setOpen(false)}>contact page</Link>.</p>
        </div>
      )}
      <button ref={btn} type="button" className="cw_btn" onClick={() => (open ? close() : setOpen(true))} aria-expanded={open} aria-haspopup="dialog">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cw_av" src="/images/chat-avatar-64.webp" srcSet="/images/chat-avatar-64.webp 1x, /images/chat-avatar-128.webp 2x" width={36} height={36} alt="" />
        <span>{open ? "Close" : "Ask AI"}</span>
      </button>
    </aside>
  );
}
