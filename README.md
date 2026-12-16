# DevFolio · Henrik Anderson Oloroso García (`Anderson-Oloroso`)

> **Bilingual (ES / EN) Interactive Engineering Portfolio & Personal Brand** built from scratch with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Motion (Framer Motion)**, a bespoke **60 FPS Vector Topology `<canvas>` Engine**, and the custom-designed **«Aegis Nexus» (`H · A · O`)** SVG monogram system.

- **Live Deployment:** [https://devfolio.lotusneo.dev/](https://devfolio.lotusneo.dev/) *(GitHub Pages mirror: [anderson-oloroso.github.io/devfolio](https://anderson-oloroso.github.io/devfolio/))*
- **GitHub Profile:** [@Anderson-Oloroso](https://github.com/Anderson-Oloroso)
- **Engineering Lab:** [Lotus Neo (`lotusneo.dev`)](https://lotusneo.dev)
- **LinkedIn:** [linkedin.com/in/Anderson-oloroso](https://linkedin.com/in/Anderson-oloroso)

---

## 1. Purpose & Visual Direction (*Kinetic Architectural Atelier*)

**DevFolio** presents the verified engineering work, methodology, career milestones, and personal discipline of **Henrik Anderson Oloroso García** — Software Development Technician based in Guatemala City specializing in **modular layered backends (`Node.js` / `Express 5` OOP), SQL-First & Vector Data (`PostgreSQL 17`, `MySQL 8`, `Qdrant`), reproducible infrastructure (`Docker Compose`), grounded AI (`Google Gemini` + `n8n` RAG), and boundary cybersecurity**.

### Key Engineering & Creative Highlights
- **Bespoke SVG Brand System («Aegis Nexus»):** Mathematical integer-grid SVG monogram (`public/brand/logo-mark.svg`), custom 45°-chamfered pure-path vector wordmark lockup (`public/brand/logo-lockup.svg`), adaptive OS-theme SVG favicon (`public/favicon.svg`), and path-draw choreographed `BrandLogo.tsx` encoding the `H · A · O` initials alongside the four architectural layers (`routes → controllers → services → repositories`) and central semantic vector ring.
- **Interactive Vector Topology Canvas (`VectorTopologyCanvas.tsx`):** DPR-aware 60 FPS spatial node lattice modeling ingress guards, service cores, and relational/vector persistence with pointer gravity, automatic offscreen `IntersectionObserver` pausing, and full `prefers-reduced-motion` respect.
- **100% Real-Time Bilingual Localization (`ES` ↔ `EN`):** Instant zero-reload language switcher (`LanguageContext.tsx`) with recursive key-parity enforcement, dynamic `<html lang>` and metadata updates, and `localStorage` persistence.
- **Dual-Theme Architectural System:** Seamless switching between **Neo Cyber Obsidian** (Dark, `#050912` / `#00E599` Neo-Emerald) and **Daylight Blueprint** (Light, `#F3F7FC` / `#00A36C`) meeting WCAG AA+ contrast ratios.
- **Direct Contact Form & Serverless Netlify Function (`netlify/functions/contact.mts`):** Validated (`Zod`) bilingual direct contact workflow (`email`, `subject`, `message`, honeypot trap, human timing verification, and per-IP rate limiting) delivering sanitized HTTPS emails via Resend or Brevo using server-only secrets (`Netlify.env.get()`).
- **Live GitHub Synchronization (`useGitHubSync.ts`):** Queries `https://api.github.com/users/Anderson-Oloroso/repos` with session caching and verified static fallback across 58 public repositories (44 original builds + 14 forks) and 14 deep-inspected flagship architectures.
- **Quick Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-first navigation, instant ES/EN and theme toggles, one-click email copy, and direct CV PDF download.

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| **Core UI & Typing** | React 19, TypeScript 5.7 (Strict Mode), Vite 6 |
| **Styling & Design Tokens** | Tailwind CSS v4, CSS Custom Properties (Dual-Theme WCAG AA+) |
| **Motion & Graphics** | `motion` (Framer Motion 12), HTML5 2D `<canvas>`, Bespoke Inline SVG, `lucide-react` |
| **Serverless Backend & Validation** | Netlify Functions v2 (`Node.js 22 / TypeScript .mts`), Zod v4, Resend / Brevo HTTPS Mail API |
| **Quality & Testing** | Vitest 3, React Testing Library, JSDOM, Bruno HTTP Contract Suite (`bruno/contact/`) |
| **CI/CD & Version Control** | GitHub Actions (`deploy.yml`), GitFlow (`main`, `develop`, `feature/*`, `release/*`), Conventional Commits |

---

## 3. Repository Architecture

```text
devfolio/
├── .github/workflows/deploy.yml       # CI quality gate (typecheck + vitest + build) & GitHub Pages CD
├── netlify.toml                       # Netlify build & Node.js ESBuild functions configuration
├── .env.example                       # Public & Netlify Functions secret variable template
├── bruno/contact/                     # Reproducible HTTP contract assertions
├── netlify/functions/                 # Serverless TypeScript mailer & security boundary
│   ├── contact.mts                    # POST /api/contact handler (Zod, CORS, Honeypot, Rate Limit)
│   └── lib/{mailer,security}.ts       # Resend / Brevo HTTPS delivery & origin allowlist
├── requirements/requirements.md       # Spec-First functional & veracity specification
├── DESIGN.md                          # Visual world, dual-theme color tokens & typography spec
├── CHANGELOG.md                       # Curated Semantic Versioning release history
├── public/
│   ├── favicon.svg                    # Adaptive light/dark prefers-color-scheme SVG favicon
│   ├── brand/
│   │   ├── logo-mark.svg              # 64x64 Aegis Nexus H-A-O SVG monogram
│   │   └── logo-lockup.svg            # 424x64 mark + custom pure-path vector wordmark
│   └── assets/
│       ├── cv/CV_Personalizado_Henrik_Anderson_Oloroso.pdf
│       ├── profile/hnk.jpeg           # Personal portrait
│       ├── diagrams/                  # Verified technical architecture diagrams
│       └── hobbies/                   # 8 authentic personal photography assets
└── src/
    ├── __tests__/portfolio-veracity.test.tsx
    ├── components/
    │   ├── brand/BrandLogo.tsx        # Animated path-draw SVG brand component
    │   ├── canvas/VectorTopologyCanvas.tsx
    │   ├── layout/{Navbar,CommandPalette,Footer}.tsx
    │   └── sections/
    │       ├── HeroSection.tsx
    │       ├── ArchitectureSection.tsx
    │       ├── ProjectsSection.tsx
    │       ├── ProjectInspectorModal.tsx
    │       ├── CareerSection.tsx
    │       ├── LifeSection.tsx
    │       └── ContactSection.tsx
    ├── context/{LanguageContext,ThemeContext}.tsx
    ├── data/{profile,projects,career,stack,hobbies}.ts
    ├── hooks/useGitHubSync.ts
    ├── i18n/translations.ts
    ├── styles/index.css
    └── types/portfolio.ts
```

---

## 4. Local Setup & Verification

```bash
# 1. Clone the repository
git clone https://github.com/Anderson-Oloroso/devfolio.git
cd devfolio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run strict TypeScript validation, Vitest veracity + backend suites, and production build
npm run typecheck
npm test
npm run build
```

### Netlify Serverless Deployment & GitHub Pages Connection
1. Import `Anderson-Oloroso/devfolio` in Netlify (`netlify.toml` auto-configures `publish = "dist"` and `functions = "netlify/functions"`).
2. Add your secret email provider key in **Netlify Project Settings → Environment variables** with scope **Functions**:
   - `RESEND_API_KEY` (or `BREVO_API_KEY`)
   - `CONTACT_RECIPIENT_EMAIL=your-email@example.com`
3. *(Optional for GitHub Pages)* Set Repository Variable `VITE_CONTACT_API_URL=https://<your-netlify-site>.netlify.app/api/contact` in GitHub Repository Settings → **Secrets and variables → Actions → Variables** so the GitHub Pages frontend posts directly to your Netlify Function.

---

## 5. GitFlow & Pull Request Discipline

This repository strictly follows **GitFlow** with **atomic English Conventional Commits** and branch integration via Pull Requests:
1. `main` — Production release branch (tagged `v1.0.0`, auto-deployed to GitHub Pages).
2. `develop` — Continuous integration branch receiving reviewed feature PRs:
   - `feature/specs-and-tooling` (PR #1)
   - `feature/brand-identity-and-assets` (PR #2)
   - `feature/verified-data-and-i18n` (PR #3)
   - `feature/kinetic-hero-and-navigation` (PR #4)
   - `feature/interactive-showcase-sections` (PR #5)
   - `feature/tests-ci-and-docs` (PR #6)
3. `release/v1.0.0` (PR #7 → `main`).

---

## 6. Author

**Henrik Anderson Oloroso García** (`Anderson-Oloroso`)  
Software Development Technician · Guatemala City, Guatemala  
- Email: `o.and871@gmail.com` · `anderson.oloroso@lotusneo.dev`  
- GitHub: [github.com/Anderson-Oloroso](https://github.com/Anderson-Oloroso)  
- LinkedIn: [linkedin.com/in/Anderson-oloroso](https://linkedin.com/in/Anderson-oloroso)
