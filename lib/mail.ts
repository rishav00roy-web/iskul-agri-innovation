import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Sign-up emails, sent through the support@iskulindia.org mailbox on Hostinger.
 * agrikul@ and info@ are aliases of that mailbox. Env: SMTP_PASSWORD (required to send),
 * SMTP_USER (default support@iskulindia.org), SMTP_HOST (default smtp.hostinger.com).
 * Hostinger's free plan allows about 100 outgoing emails a day.
 */
const USER = process.env.SMTP_USER || "support@iskulindia.org";
export const mailConfigured = () => !!process.env.SMTP_PASSWORD;

let tx: Transporter | null = null;
const transport = () => (tx ??= nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.hostinger.com", port: Number(process.env.SMTP_PORT) || 465, secure: (Number(process.env.SMTP_PORT) || 465) === 465,
  auth: { user: USER, pass: process.env.SMTP_PASSWORD },
}));

export type Site = "agri" | "main";
const SITES = {
  agri: { name: "AGRIKUL", from: "agrikul@iskulindia.org", url: "https://agri.iskulindia.org" },
  main: { name: "ISKUL INDIA", from: "info@iskulindia.org", url: "https://www.iskulindia.org" },
};
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Send from the site's alias. If the server will not send as the alias, send from the mailbox with the alias as Reply-To. */
async function send(site: Site, to: string, subject: string, text: string) {
  const s = SITES[site];
  // Auto-Submitted stops the mailbox autoreply (and other autoresponders) from answering these emails.
  const msg = { to, subject: oneLine(subject), text, replyTo: s.from, headers: { "Auto-Submitted": "auto-generated" } };
  try { await transport().sendMail({ ...msg, from: { name: s.name, address: s.from } }); }
  catch (e) {
    if (!/sender|553|550|5\.7\.1/i.test(String(e))) throw e;
    await transport().sendMail({ ...msg, from: { name: s.name, address: USER } });
  }
}

export type SignUp =
  | { kind: "student"; ref: string; email: string; name: string; institution: string; cls: string; programme: string; age: string }
  | { kind: "institution"; ref: string; email: string; name: string; type: string; district: string; students: number }
  | { kind: "teacher"; ref: string; email: string; name: string; subjects: string; qualification: string; experience: string; district: string; state: string; pincode: string; areas: string };

const details = (r: SignUp) => r.kind === "student"
  ? [`Name: ${r.name}`, `Institution: ${r.institution}`, `Class, course or year: ${r.cls}`, `Programme: ${r.programme}`, `Age group: ${r.age}`]
  : r.kind === "teacher"
  ? [`Name: ${r.name}`, `Subjects: ${r.subjects}`, `Programmes: ${r.areas}`, `Qualification: ${r.qualification}`, `Teaching experience: ${r.experience}`, `District: ${r.district}`, `State: ${r.state}`, ...(r.pincode ? [`PIN code: ${r.pincode}`] : [])]
  : [`Institution: ${r.name}`, `Type: ${r.type}`, `District: ${r.district}`, `Number of students: ${r.students}`];

/** Confirmation to the person (only if they gave an email) and an alert to support@. Never includes Aadhaar. Errors are logged, not thrown. */
export async function sendSignUpEmails(site: Site, r: SignUp) {
  if (!mailConfigured()) return;
  const s = SITES[site];
  const what = r.kind === "institution" ? "an institution" : `a ${r.kind}`;
  const lines = details(r).map(oneLine).join("\n");
  const jobs: Promise<unknown>[] = [];
  if (r.email) jobs.push(send(site, r.email, `You have registered as ${what} with ${s.name}`,
`Hello,

Thank you for registering as ${what} with ${s.name}.

Reference number: ${r.ref}
${lines}

We will contact you with the next steps. If you did not make this sign-up, please reply to this email.

${s.name}
${s.url}`));
  jobs.push(send(site, USER, `New ${r.kind} sign-up on ${s.name}: ${r.name} (${r.ref})`,
`A new ${r.kind} signed up on ${s.url}.

Reference number: ${r.ref}
${lines}
Email: ${r.email || "not given"}`));
  for (const res of await Promise.allSettled(jobs)) if (res.status === "rejected") console.error("signup mail", res.reason);
}
