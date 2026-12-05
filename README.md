# ISKUL AGRI INNOVATION: front end (Next.js, static export)

Front end only. There is no backend, database, login, payment or storage. Forms check entries in the browser and show a thank-you message; dashboards are labelled "Demo preview" and use made-up sample data. Needs Node 20 or newer. English only.

## Run it
    npm install
    npm run dev          # live preview at http://localhost:3000
    npm run build        # writes the static site to ./out
    npm run preview      # serves ./out at http://localhost:3000 (after a build)

Open the site through a server. Double-clicking `out/index.html` will not load styles.

## Who it is for, and who buys
- Open to all education institutions: schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres. The shared wording is in `InstitutionNote` and `MinorNote` in `components/ui.tsx`.
- Students under 18 need parent or guardian consent; students aged 18 or older give their own consent (the student form asks which applies).
- LIOS buys accepted products from students, families, farmers and institutions under written agreements, quality standards and legal requirements. Wording: `ProcureNote` in `components/ui.tsx`. No purchase of any product or quantity is promised, and no returns are guaranteed.
- Page addresses changed from `school` to `institution` (`/institution-management/`, `/register/institution/`, `/dashboards/institution/`). `vercel.json` redirects the old addresses. On other hosts, small pages at the old addresses forward visitors to the new ones.

## Motion
- The hero enters once on load; links and buttons answer on hover and press; nothing else moves on scroll except two scrubbed moments (the three phases on the home page and the 10-step path on the home farming page).
- Those two use GSAP with ScrollTrigger, loaded only on those pages after first paint (about 40 KB gzipped). GSAP is free for commercial use under its "Standard No Charge" licence (it only forbids using it to build a visual animation tool that competes with Webflow). Keep the licence notice if you copy the code.
- Reduced motion: the path and phases show fully lit, hover movement is off, and nothing animates.

## Pages (26)
Home; Agricultural Education; ISKUL Fish Farming; ISKUL Livestock Farming; Integrated Farming (interactive); Student Home Farming (10 steps); Institutions and LIOS Procurement; Investment (illustrative profit-sharing example); Trainer and Farmer Partnership; Digital Learning Library; About (organisation structure); Contact; Registration forms (institution, student, investor, trainer, farmer); Demo dashboards (institution, student, parent, investor, farm project).

## Where things are
- `app/<page>/page.tsx`: one file per page (content, title, description)
- `components/RegForm.tsx`: the shared client-side form (fields are listed in each register page)
- `components/IntegratedMap.tsx`: interactive integrated farming illustration
- `components/DashBits.tsx`: dashboard building blocks; `components/ui.tsx`: shared blocks and the safeguard notices
- `lib/site.ts`: navigation, SITE_URL (assumed `https://agri.iskulindia.org`), image alt text
- `app/globals.css`: styling (blue, green, white, earthy brown)
- `public/images/`: photos reused from the ISKUL INDIA site; `fish-*` and `livestock-*` are placeholders (replace by filename, 800 and 1600 px wide WebP)

## Putting it on a subdomain later (not done here)
1. Pick the name (this project assumes `agri.iskulindia.org`) and set it in `lib/site.ts`.
2. `npm run build`, then upload the `out/` folder to any static host (the same host as the main site, Netlify, Vercel, Cloudflare Pages or GitHub Pages).
3. In the domain's DNS, add a CNAME record `agri` pointing to the host's address (or an A record, as the host instructs), and add `agri.iskulindia.org` as a custom domain in the host. HTTPS is issued automatically by most hosts.
4. Link to it from www.iskulindia.org (the main site's Agri Innovation pages).
No publishing, pushing or DNS change has been made.

## Before going live
- The real application (login, database, payments, uploads) still has to be built; this is the front end only.
- Add real contact details and the written procurement policy (quality standards, pricing, quantities, collection and payment timelines are placeholders).
- Replace the placeholder images and logo (the logo is a cropped screenshot).
- Have a lawyer review the investment, child-protection and procurement wording.

## Astryx (branch `astryx`)
Adopted: brand theme built to static CSS (`theme/agriTheme.ts`, rebuild with `npx astryx theme build theme/agriTheme.ts`), `<Theme>` + `<LinkProvider>`, Banner (notices), Badge, Button, form fields (TextInput, TextArea, NumberInput, DateInput, Selector, CheckboxList, FileInput), Table, ProgressBar.
Kept custom: floating header and circle menu, hero, cards, journey/phases (GSAP), diagram, dashboard shell, footer. Site CSS sits in `@layer site`, after Astryx layers.
Not used: AppShell/page layout components (they conflict with the brand layout). Astryx is MIT licensed.
To go back: `git checkout main` (commit 2f96a7e plus checkbox fix) or use the iskulagri-next-fallback copy.
