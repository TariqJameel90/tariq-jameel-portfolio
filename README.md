# Tariq Jameel — Portfolio Website

Premium personal portfolio for **Tariq Jameel** — WordPress & Web Developer | Local SEO
Specialist in Training | Linux & DevOps Enthusiast (Pakistan).

**Status:** Complete site, ready to publish — Home, About, Skills, Services, Projects,
Experience, Learning Journey, Contact, Privacy Policy, and a custom 404. Cream + gold
design with script accents (Tariq's chosen layout); light theme by default, dark toggle
available. Contact form is email-system-ready (see below). Not deployed yet —
deployment is Tariq's final step.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS (design tokens as CSS variables, dark + light themes)
- Framer Motion (gentle entrance animations, respects `prefers-reduced-motion`)
- Lucide React icons
- Fonts: Plus Jakarta Sans (headings), Inter (body), Caveat (gold script accents) via `next/font`

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

## Deploy (publish steps)

1. Push this folder to a **new** GitHub repository named `tariq-jameel-portfolio`
   under TariqJameel90. Do **not** use the existing `tariqjameel90.github.io`
   repository — it hosts a live file.
2. Create a free Web3Forms access key at https://web3forms.com using
   **tariq900662@gmail.com** (verify that inbox), so contact-form messages
   land straight in Tariq's inbox. Keep the key private — it goes in an
   environment variable, never in code.
3. Import the GitHub repository into Vercel (free tier is enough) and deploy.
   In Vercel Project Settings → Environment Variables, set:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — the Web3Forms access key from step 2.
     With it set, the contact form sends directly to Tariq's inbox
     ("Send Message" + success confirmation). Without it, the form honestly
     opens the visitor's email app instead.
   - `NEXT_PUBLIC_SITE_URL` — after the first deploy, set this to the real
     site URL (e.g. `https://tariq-jameel-portfolio.vercel.app`), then
     redeploy so canonical/Open Graph URLs, `sitemap.xml`, and `robots.txt`
     use the real address instead of the local-development fallback.
4. Optionally connect a custom domain in Vercel project settings, then update
   `NEXT_PUBLIC_SITE_URL` to the domain and redeploy.
5. After deploying, send one test message through the live contact form and
   confirm it arrives at tariq900662@gmail.com.

See `.env.example` for the variable names (no real values are committed;
`.env` / `.env*.local` are git-ignored).

## Editing content

All personal facts live in `src/data/` — edit there, not inside components:

- `profile.ts` — name, title, email, social links, portrait, education
- `skills.ts` — skill groups with honest proficiency labels
- `services.ts` — services (no prices; "Contact for a quote")
- `projects.ts` — completed live projects + learning projects
- `experience.ts` — Inara Technologies timeline
- `learning.ts` — Learning Journey stages, current focus, next goals
- `about.ts` — About page copy

## Honesty rules

- Skills are labelled Practical Experience / Basic Knowledge / Learning / Exploring (no percentages).
- Local SEO is labelled "in training"; Linux/Docker help is basic assistance only.
- No invented clients, testimonials, metrics, or certifications.
- The contact form is honest in both modes: with
  `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` set it sends via Web3Forms to Tariq's inbox
  and only confirms success after an OK response; without it, it opens the
  visitor's email app (`mailto:`) and says so plainly.
