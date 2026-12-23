# DHEERAJ — From Singularity to Infinity

An immersive, continuous cosmic evolution portfolio built for **Dheeraj Kumar** (Web Developer & UI/UX Designer, Bengaluru, India), rebuilt from the verified source of truth at `https://dheeraj-the-developer.vercel.app/`.

## Concept & Architecture

One persistent WebGL universe canvas (`Three.js` + custom GLSL shaders + `GSAP ScrollTrigger`) evolves deterministically forward and backward across **11 causally connected chapters**:

1. **The Singularity** (`0.00–0.085`) — Opening stillness, Einstein lensing halo, gravitational core pulse, `[ BEGIN THE JOURNEY ]`
2. **The Big Bang** (`0.085–0.18`) — Metric expansion of space, identity reveal (`DHEERAJ · DEVELOPER ECOSYSTEM`)
3. **The First Matter** (`0.18–0.275`) — About Dheeraj, design philosophy, coordinates
4. **The Atomic Age** (`0.275–0.375`) — Electron-cloud probability orbitals + interactive molecular **Skills Network** (zero fake percentages)
5. **The First Stars** (`0.375–0.465`) — Scale pullback into swirling nebula + 7-stage unified process
6. **The Elements of Creation** (`0.465–0.585`) — All **12 verified live projects** with discipline/region filters & camera-focus `ProjectShowcase`
7. **The Evolution of Worlds** (`0.585–0.675`) — Fresnel atmospheric spheres for the **4 verified career roles**
8. **The Emergence of Life** (`0.675–0.755`) — `BSc UX Design & Development` degree & 3 core disciplines
9. **The Age of Intelligence** (`0.755–0.835`) — Synaptic neural network with **3 verified collaborator testimonials**
10. **The Digital Universe** (`0.835–0.918`) — Callback morph into precision geometric data lattice + 6 services + `/blog` portal + categorized verified FAQ
11. **Infinity** (`0.918–1.00`) — Grand harmonic convergence, contact form (`/api/contact`), verified direct channels, poetic return to the pulsing singular point

## Key Features & Routes

- **`/`** — Continuous 11-scene scroll universe with **The Cosmic Timeline** vertical nav (desktop) / compact pill (mobile), Cosmic Index menu, motion toggle, `prefers-reduced-motion` support, and CSS fallback when WebGL is unavailable.
- **`/about`** — Full verified bio, philosophy, disciplines, 4 roles, degree, and testimonials.
- **`/portfolio`** — Complete 12-project archive with scope/region filters, Grid & Index views, and case overview modal.
- **`/services`** — All 6 verified services with inclusions, 4-step processes, and service-specific FAQs.
- **`/blog` & `/blog/[slug]`** — Full Markdown publishing engine (`content/blog/*.md`) with search, categories, tags, pagination, syntax-highlighted code blocks, table of contents, reading progress bar, social sharing, related posts, and `BlogPosting` JSON-LD. Ships with zero fabricated articles.
- **`/contact`** — Dedicated contact page with verified channels and validated form submission.
- **`/feed.xml`**, **`/sitemap.xml`**, **`/robots.txt`**, **`/opengraph-image`**, **`/manifest.webmanifest`** — Complete SEO & RSS infrastructure.
- **ORIGIN Assistant (`/api/origin`)** — Optional server-side LLM (`GEMINI_API_KEY` or `OPENAI_API_KEY`) strictly grounded in verified data, with a transparently labelled **Guided Knowledge Mode** verified lookup fallback when unset.
- **Contact API (`/api/contact`)** — Zod validation, honeypot protection, optional `RESEND_API_KEY` delivery, and safe local `data/messages.jsonl` archive fallback.

## Running Locally

```bash
npm install
npm run dev
```

Production verification:

```bash
npm run typecheck
npm run build
npm run start
```

Copy `.env.example` to `.env.local` if you want to enable Resend email dispatch or live LLM replies for ORIGIN.

## Verified Content Integrity Notes

- **Projects (12 verified):** Oud Alfaisal, House of Favola, Fifth Designs, SBL Corp, The Estates, Maharshi, Firststage, RS Dental Group, Roly's Mobiles, 1 Heart Care Services, Beginnings Early Learners, Complete Care Support Services. Project examples mentioned in the brief (*CCS Calculator*, *The Quirky Crew*) were not present on the live audited site and were excluded rather than invented.
- **Broken live assets:** Existing `/assets/uploads/...` screenshot paths return HTTP 404 on the live site; clean architectural SVG viewport specimens render instead so zero broken images occur.
- **Experience (4 verified roles):** Bova Technologies (KlipIt) (`2026 – Present`), Shopamarketing (`2023 – 2025`), Buzzzcraft (`2022 – 2023`), Brandshark (`2021 – 2022`).
- **Education & Certifications:** Only `Bachelor of Science (BSc UX Design & Development)` is listed on the live site. Unverified external certifications (e.g., IBM) were intentionally omitted.
- **Socials:** Only verified profiles (LinkedIn, Instagram, Facebook) plus email/phone/Google Maps are linked. GitHub and X/Twitter were not present and were omitted.
- **Blog:** `/blog/` returns HTTP 404 on the live site, so the complete publishing engine ships ready with zero fabricated articles.
