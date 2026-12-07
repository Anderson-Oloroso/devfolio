# DevFolio — Architectural & Functional Specification (`Spec-First`)

## 1. Objective & Scope
Design, engineer, and publish **DevFolio**, the next-generation bilingual (Spanish / English) interactive personal portfolio and brand identity of **Henrik Anderson Oloroso García** (`Anderson-Oloroso`), hosted in a brand-new GitHub repository (`Anderson-Oloroso/devfolio`).

## 2. Strict Veracity & Data Governance Contract
All biographical facts, career milestones, academic records, skills, personal interests, visual assets, and showcased software projects originate **exclusively** from verified primary sources:
1. **`CV_Personalizado_Henrik_Anderson_Oloroso.pdf`** (migrated from `my-personal-brand/assets/cv/`).
2. **Personal Portrait (`Hnk.jpeg`) & Authentic Hobby Media** (migrated from `my-personal-brand/assets/img/`).
3. **Official Profile Repository (`Anderson-Oloroso/ReadMe.md`)**.
4. **Live GitHub Public Repositories (`gh api users/Anderson-Oloroso/repos`)**: 59 public repositories (45 own non-fork repositories + 14 forks) audited via Chain of Note (`CoN`).

Zero recycled code, layout, or cyberpunk HUD aesthetics from `my-personal-brand` are permitted. Zero invented metrics, employers, certifications, or technologies are permitted.

## 3. Core Functional Modules
1. **Kinetic Above-the-Fold Hero & Vector Topology Stage**:
   - Interactive 60 FPS DPR-aware `<canvas>` lattice representing layered backend routing (`Client → Guard → Service → SQL / Vector Core`) responsive to pointer gravity and `prefers-reduced-motion`.
   - Bespoke SVG Personal Brand Mark with path-draw choreography, editorial portrait frame (`Hnk.jpeg`), live Guatemala City (`UTC-6`) clock, C1 English fluency badge, and live GitHub repository telemetry.
2. **Real-Time Bilingual Engine (`ES` ↔ `EN`)**:
   - Instant zero-reload language switching covering 100% of interface controls, ARIA attributes, navigation, architectural descriptions, career history, hobbies, command palette, and footer.
   - Persists preference in `localStorage` (`devfolio_lang`) and updates `<html lang="...">` and document metadata dynamically.
3. **Dual-Theme Architectural System (`Obsidian Atelier` Dark ↔ `Daylight Blueprint` Light)**:
   - Accessible WCAG AA+ contrast (`≥ 4.5:1` body, `≥ 7:1` primary copy) across both modes, honoring system preference and user override (`devfolio_theme`).
4. **Interactive Command Palette (`Ctrl+K` / `⌘K`)**:
   - Keyboard-navigable quick launcher for section jumping, ES/EN toggle, Dark/Light toggle, technology project filtering, CV download, and one-click email copy with toast confirmation.
5. **Interactive 4-Layer Architecture & Stack Workbench**:
   - Visual simulator of Henrik's signature engineering methodology (`Data & Spec First`, `Node.js ESM Layered OOP`, `Hybrid SQL + Qdrant Vector Retrieval`, `Docker & Boundary Security`) linked directly to his 18+ verified technologies and real proof repositories.
6. **Live-Synchronized GitHub Project Showcase & Architecture Inspector**:
   - Curated showcase of 14 flagship & newest repositories (`Prisma Vault v0.3.1`, `Sibila Desk Backend`, `Orion Link FTTH CRM`, `Ecosfera`, `NightOwl Mini-SOC`, `QTrail`, `Lueurfle RAG Ecosystem`, `Tessa`, `Minerva Lib`, `KarenFlix`, `Lotus Neo`, `Node Express Core`, `TechZone`, `MasterPass`).
   - Category filtering with spring layout animations, deep-dive Architecture Drawer (sister repos, verified live demos on Railway/Netlify/Custom Domain, technical architecture diagrams), plus live background synchronization against `https://api.github.com/users/Anderson-Oloroso`.
7. **Complete Verified Career, Intensive Education & Endorsements**:
   - Work Experience: **SoftPlus** (`OMS Backend`, 2026–Present), **Campuslands GT** (`ALBA` Backend & Scrum Master, 2026–Present), and **Ministerio de la Defensa Nacional** (IT Assistant, Sept–Oct 2025).
   - Education: **Campuslands** (Software Development Technician, 2,100 intensive hours, 2026–Present) and **Villa de los Niños – Hermanas de María** (Bachillerato en Computación, 2024–2025), plus verified academic/technical endorsements and adaptive skills.
8. **Human Rhythm — Asymmetric Editorial Bento & Lightbox**:
   - 8 authentic personal interests outside code (`Calisthenics`, `Futsal`, `Reading`, `Walking`, `Nature`, `Call of Duty: Mobile`, `Family & Friends`, `Adrenaline Adventures`) with verified photography and keyboard-accessible lightbox.

## 4. Technical Stack & Quality Gates
- **Framework & Language:** React 19 + TypeScript 5.8 (strict mode) + Vite 6.
- **Styling & Motion:** Tailwind CSS v4 + CSS Custom Properties + `motion` (Framer Motion 12) + `lucide-react`.
- **Testing & Verification:** Vitest + Testing Library verifying 100% ES/EN translation key parity, zero untranslated strings, asset integrity, and responsive breakpoints (`390px`, `834px`, `1512px`).
- **Version Control:** GitFlow (`main`, `develop`, `feature/*`, `release/v1.0.0`), atomic English Conventional Commits, and GitHub Pull Requests.
