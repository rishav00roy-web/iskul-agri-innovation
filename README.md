# AGRIKUL: front end (Next.js)

Front end plus one small server route for the AI chat assistant (see below). There is no database, login, payment or storage. Forms check entries in the browser and show a thank-you message; dashboards are labelled "Demo preview" and use made-up sample data. Needs Node 20 or newer. English only.

## Run it
    npm install
    npm run dev          # live preview at http://localhost:3000
    npm run build        # production build (.next)
    npm start            # serves the build at http://localhost:3000

## Who it is for, and who buys
- Only for schools, colleges and universities (no ITIs, polytechnics, coaching centres or other learning centres). The shared wording is in `InstitutionNote` in `components/ui.tsx`; the form list is `INSTITUTION_TYPES` in `lib/assamInstitutions.ts`.
- Exactly three programmes everywhere, forms included: Organic and Natural Farming, Livestock Farming, Fishery Farming (`PROGRAMMES` in `lib/site.ts`).
- Core idea: students earn while they learn. After training they grow produce in a kitchen garden at home and LIOS buys it back, so they can help pay for their own education.
- Students under 18 need parent or guardian consent; students aged 18 or older give their own consent (the student form asks which applies).
- LIOS buys accepted products from students, families, farmers and institutions under written agreements, quality standards and legal requirements. Wording: `ProcureNote` in `components/ui.tsx`. No purchase of any product or quantity is promised, and no returns are guaranteed.
- Old addresses redirect: `/home-farming/` to `/kitchen-garden/`, `/integrated-farming/` to `/agricultural-education/`, and `school` addresses to `institution` (`/institution-management/`, `/register/institution/`, `/dashboards/institution/`). `vercel.json` redirects the old addresses. On other hosts, small pages at the old addresses forward visitors to the new ones.

## Motion
- The hero enters once on load; links and buttons answer on hover and press; nothing else moves on scroll except two scrubbed moments (the three phases on the home page and the 10-step path on the home farming page).
- Those two use GSAP with ScrollTrigger, loaded only on those pages after first paint (about 40 KB gzipped). GSAP is free for commercial use under its "Standard No Charge" licence (it only forbids using it to build a visual animation tool that competes with Webflow). Keep the licence notice if you copy the code.
- Reduced motion: the path and phases show fully lit, hover movement is off, and nothing animates.

## Pages
Home; Agricultural Training; Organic and Natural Farming; Livestock Farming; Fishery Farming; Student Kitchen Garden (10 steps); Institutions and LIOS Buy-back; Investment (illustrative profit-sharing example); Trainer and Farmer Partnership; Digital Learning Library; About (organisation structure); Contact; Registration forms (institution, student, investor, trainer, farmer); Demo dashboards (institution, student, parent, investor, farm project).

## Where things are
- `app/<page>/page.tsx`: one file per page (content, title, description)
- `components/RegForm.tsx`: the shared client-side form (fields are listed in each register page)
- `components/JoinList.tsx`: the Enrol list and the menu's Join column, with the "Join as" dropdown (Investor, Trainer, Farmer)
- `components/DashBits.tsx`: dashboard building blocks; `components/ui.tsx`: shared blocks and the safeguard notices
- `lib/site.ts`: navigation, SITE_URL (assumed `https://agri.iskulindia.org`), image alt text
- `app/globals.css`: styling (blue, green, white, earthy brown)
- `public/images/`: photos reused from the ISKUL INDIA site; replace any photo by saving a new file with the same name (800 and 1600 px wide WebP)

## Putting it on a subdomain later (not done here)
1. Pick the name (this project assumes `agri.iskulindia.org`) and set it in `lib/site.ts`.
2. Deploy on Vercel (recommended). The site is no longer a pure static export because the chat assistant needs a server route; a static-only host (GitHub Pages, plain file hosting) cannot run it.
3. In the domain's DNS, add a CNAME record `agri` pointing to the host's address (or an A record, as the host instructs), and add `agri.iskulindia.org` as a custom domain in the host. HTTPS is issued automatically by most hosts.
4. Link to it from www.iskulindia.org (the main site's Agri Innovation pages).
No publishing, pushing or DNS change has been made.

## Before going live
- The real application (login, database, payments, uploads) still has to be built; this is the front end only.
- Add real contact details and the written procurement policy (quality standards, pricing, quantities, collection and payment timelines are placeholders).
- Replace the placeholder images and logo (the logo is a cropped screenshot).
- Have a lawyer review the investment, child-protection and procurement wording.

## Latest changes (v3, on the four-skill design)
Enrol dropdown in the header (hero has no buttons; Investor and Agriculture Partner shown as Coming soon), Education Institute wording and `/register/education-institute/` (old addresses redirect), searchable Assam institution list in `lib/assamInstitutions.ts` (SAMPLE entries, replace with the real list), Aadhaar required on the student form, student photo and ID optional, optional email and registration number, institution document uploads, Livestock merged with Dairy, Basic Agriculture removed, light colour scheme forced. Astryx is archived on the `astryx` branch.

## AI chat assistant ("Ask AI", bottom right)
A small widget (`components/ChatWidget.tsx`) calls `app/api/chat/route.ts`, which forwards the conversation to the Groq chat completions API. The key stays on the server: it is never in the code, the repo or the browser.

- **Model and limits:** `lib/chat-config.ts` (model name `GROQ_MODEL`, message length, message count, rate limits, timeout). Check https://console.groq.com/docs/models for current models.
- **What it may say:** `lib/chat-knowledge.ts` holds a compact summary of the site and the rules (no guaranteed returns, no purchase promises, voluntary student participation, no recognition claims, no sensitive data, no revealing instructions). Update the summary when pages change.
- **Protection:** 500 characters per message, 10 user messages per chat, per-IP rate limit (8 per minute, 60 per hour; kept in memory, so it is best effort on serverless hosting), 20 s timeout, same-origin requests only, numbers that look like Aadhaar/card/PAN/UPI are never forwarded to the model, friendly error messages, nothing stored (chats exist only in the visitor's browser tab). Add a stronger limiter (for example Vercel WAF rate limiting or Upstash) if traffic grows.
- **Hosting change:** `output: "export"` was removed from `next.config.mjs`, otherwise the API route cannot exist. All pages are still pre-rendered at build time and served as static files; `/api/chat` is the only server-run part. `vercel.json` redirects are unchanged.

### Add the key on Vercel
1. Create a key at https://console.groq.com/keys (name it e.g. `iskul-agri-site`).
2. In Vercel: your project > **Settings** > **Environment Variables**.
3. Name `GROQ_API_KEY`, paste the key as the value, tick Production (and Preview if wanted), tick **Sensitive** if offered, **Save**.
4. **Redeploy** (Deployments > the latest > Redeploy). Environment variables only apply to new deployments.
5. Open the site, click **Ask AI**, and ask a question.

### Run locally
Copy `.env.example` to `.env.local` (git ignores it), put the key after `GROQ_API_KEY=`, then `npm run dev`. With no key the widget shows "The assistant is not switched on yet". For UI testing without a key, set `CHAT_MOCK=1` in `.env.local` (works only in `npm run dev`, never in production).

### Rotate the key
1. Create a new key in the Groq console.
2. In Vercel, edit `GROQ_API_KEY` and paste the new value, then redeploy.
3. Check the assistant answers, then **delete the old key** in the Groq console.
4. Update your local `.env.local`.
Rotate straight away if a key was ever pasted in a chat, email, screenshot or commit. Never put the key in code, the README or a `NEXT_PUBLIC_` variable (those are sent to the browser).

## Demo sign-ups (MySQL)
The institution and student forms save demo sign-ups through `/api/demo` into MySQL on Hostinger.
Set these Node.js environment variables on the server (never commit them): `DB_HOST` (127.0.0.1), `DB_NAME`, `DB_USER`, `DB_PASSWORD`.

Sign-up emails: set `SMTP_PASSWORD` to the password of the support@iskulindia.org mailbox. Each sign-up then sends a confirmation to the email the person gave (if any) and an alert to support@. Main-site sign-ups are sent as info@, AGRIKUL sign-ups as agrikul@ (both aliases of support@). Aadhaar is never included, and the email address is not stored. Optional: `SMTP_USER`, `SMTP_HOST`, `SMTP_PORT`. Without `SMTP_PASSWORD`, sign-ups still save but no email is sent.
The tables are created and the 4 demo institutions and 4 demo students are seeded on first use (`lib/db.ts`). Only the last 4 digits of an Aadhaar number are stored. The main site's forms post to the same API.

## Gallery photos
`lib/gallery.ts` lists the real photos on `/gallery/` with their alt text; files are `public/images/gallery/<file>-600.webp` and `-1200.webp` (longest side). Publish photos of students only with permission from the school and parents, and blur ID cards first.
The `field-*` slots in `lib/site.ts` are the same real photos used on other pages. Give a replaced photo a new name, so browsers do not keep showing the old one.
