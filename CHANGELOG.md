# Changelog

All notable changes to **DevFolio** are documented in this file following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.7.3] - 2026-12-16

### Changed
- **SEO Canonical & OpenGraph Metadata (`index.html`, `.env.example`):** Added `<link rel="canonical" href="https://devfolio.lotusneo.dev/" />`, `og:url`, and absolute `og:image` targeting the custom domain, plus updated `.env.example` `ALLOWED_ORIGINS`.
- **Lotus Neo Project Telemetry Sync (`projects.ts`):** Updated the `lotusneo` showcase metadata to reflect the `v2.0.0` interactive architecture upgrade on `lotusneo.dev`.

## [1.7.2] - 2026-12-16

### Changed
- **Custom Domain Support (`security.ts`, `README.md`):** Added `https://devfolio.lotusneo.dev` to built-in `CORS` allowed origins for the serverless contact endpoint and updated primary deployment links.

## [1.7.1] - 2026-12-15

### Fixed
- **Netlify Runtime Env Fallback & Diagnostics (`contact.mts`, `mailer.ts`):** Added explicit `process.env` fallback when `Netlify.env.get()` returns empty or undefined in Node.js Lambda bundles, plus safe server-side HTTP error logging for Resend/Brevo responses without exposing secrets.

## [1.7.0] - 2026-12-15

### Added
- **Direct Validated Contact Form (`ContactSection.tsx` & `src/shared/contactSchema.ts`):** Replaced the static direct-email tiles with a bilingual (`ES`/`EN`), accessible contact form featuring required `email`, `subject`, and `message` fields, live character counters, client + server Zod validation, an invisible anti-spam honeypot field (`companyWebsite`), timing check (`formLoadedAt`), and dedicated live status/confirmation/error feedback.
- **Node.js / TypeScript Serverless Mailer Backend (`netlify/functions/contact.mts`, `netlify.toml`):** Added Netlify Functions v2 endpoint (`/api/contact`) with strict `CORS` origin allowlist, `16 KB` payload cap, CRLF header-injection prevention, HTML XSS escaping, sliding-window per-IP rate limiting, and secure HTTPS mail delivery via Resend (`RESEND_API_KEY`) or Brevo (`BREVO_API_KEY`) reading secrets exclusively via `Netlify.env.get()`.
- **HTTP Contract & Backend Verification Suites (`bruno/contact/` & `contact-backend.test.ts`):** Added reproducible Bruno HTTP requests and automated Vitest coverage testing empty fields, malformed emails, CRLF injection, oversized payloads, honeypot bots, timing bursts, IP rate limits, and email provider dispatch.

## [1.6.1] - 2026-12-14

### Changed
- **Post-Cleanup GitHub Baseline Sync (`profile.ts`, `translations.ts`, `README.md`):** Updated verified static fallback telemetry from `59/45` to `58` public repositories (`44` original non-fork repositories + `14` forks) following the permanent removal of deprecated legacy portfolio repositories on GitHub.

## [1.6.0] - 2026-12-14

### Added
- **3D Perspective Cyber-Architect Command Battlestation (`ScrollWorkstationRig`):** Re-engineered the background workstation into a real-time 3D perspective `<canvas>` engine with depth-sorted volumetric geometry, 3D orbital camera rotation on scroll, panoramic triple-monitor array (21:9 ultrawide center monitor with floating holographic AR layer, angled left portrait code monitor, and angled right SOC radar monitor), triple-fan Tensor GPU brick with spinning 3D rotors, levitating quantum CPU reactor with counter-rotating 3D gyroscopic rings, 4 harmonic-wave DDR5 Neo-Blades, 32 mechanical keycaps rippling in a 3D sinusoidal wave, and orbiting Docker/Qdrant satellite pods tethered by photon-streaming fiber conduits.

### Changed
- **Neo-Emerald & Cyber-Cyan Cool Architectural Palette (`index.css`, `AmbientAtelierBackdrop`, `ProjectVisualBanner`, `BrandLogo`):** Eliminated all warm amber/coral/ivory tones across the entire design system, brand SVGs, and 14 project schematics in favor of a razor-sharp **Neo-Emerald (`#00e599` dark / `#00a36c` light)**, **Cyber-Cyan (`#22d3ee`)**, and **Electric Indigo (`#818cf8`)** palette with WCAG AAA button contrast.

### Removed
- **Section Header Sculpture Boxes (`SectionHeaderSculpture`):** Removed the boxed header sculpture widgets from Architecture, Career, Life, and Contact sections for a cleaner, unobstructed editorial layout.

## [1.5.0] - 2026-12-13

### Added
- **Scroll-Assembled Background Isometric Workstation (`ScrollWorkstationRig`):** Fixed full-viewport 3D isometric engineering computer & modular server rig composed of 9 mechanical/hardware subsystems (CNC base chassis with USB-C I/O, circuit-traced motherboard PCB, levitating silicon CPU core, dual DDR5/NVMe blades, scroll-spinning thermal fan, sculpted isometric keyboard & glass trackpad deck, angled monitor bezel with dual hinges, floating holographic IDE code screen, and fiber-linked 3-blade server pod) that continuously assemble and disassemble across open blank spaces as the user scrolls.

### Changed
- **Complete Untruncated Hero Personal Biography (`HeroSection`):** Removed the 170-character slice truncation in the Hero portrait signature card so 100% of the personal description (`PROFILE_DATA.about`) renders clearly in both Spanish and English.
- **Translucent Architectural Glass Surfaces (`index.css`):** Tuned `.surface-card` and `.surface-elevated` with semi-translucent glass tokens and subtle backdrop blur so the animated background workstation remains softly visible ("medio desvanecido") behind foreground content while preserving full WCAG AA+ text contrast.

## [1.4.0] - 2026-12-13

### Added
- **Warm Living Architectural Atelier Backdrop (`AmbientAtelierBackdrop`):** Full-viewport ambient illumination with three slow-drifting volumetric radial washes (`--aurora-amber`, `--aurora-jade`, `--aurora-coral`) paired with a 60 FPS DPR-aware blank-space micro-assembly `<canvas>` whose floating architectural shards (`diamond`, `bracket`, `ring`, `dot`) magnetically assemble into an orbital constellation around the user's cursor.
- **Scroll-Assembled Section Header Sculptures (`SectionHeaderSculpture`):** Filled empty right-hand header voids across sections with four tailored SVG kinetic sculptures (`tesseract` in Architecture, `gyroscope` in Career, `lotus` in Life, and `nexus` in Contact) that physically assemble as the user scrolls into each section and disassemble on hover or click.
- **Mechanical Section Assembly Bridges (`SectionBridgeDivider`):** Replaced static horizontal divider lines between sections with scroll-linked `[ ◇ ]` mechanical joints and extending warm amber/emerald light beams.

### Changed
- **Warmer Obsidian & Ivory Palette Tokens (`index.css`):** Calibrated dark (`#090b10` / `#10141f`) and light (`#faf8f4` / `#f2ede4`) canvas tokens with warm amber border highlights to eliminate cold negative spaces while preserving WCAG AA+ contrast and `prefers-reduced-motion` accessibility.

## [1.3.0] - 2026-12-11

### Changed
- **14 Unique Dark-Contrast Kinetic Project Banners (`ProjectVisualBanner`):** Removed the light-background physical data-modeling raster images (`minerva-diagram.png` and `karenflix-diagram.png`) that broke visual contrast, and crafted 14 distinct, repository-specific animated SVG scenes (fanning library volumes for `Minerva Lib`, 3D cinema triptych & decay curve for `KarenFlix`, Bezier n8n workflow for `Tessa`, blooming geometric lotus for `Lotus Neo`, dark-contrast PostgreSQL ER tables for `TechZone`, unlocking AES-128 padlock for `MasterPass`, 6-pod hexagonal Docker cluster for `Node Express Core`, plus tailored kinetic scenes for `Prisma Vault`, `Orion Link`, `Sibila Desk`, `Ecosfera`, `QTrail`, `Lueurfle`, and `NightOwl`), each sharing the same high-contrast `#070c16` obsidian palette and interactive explode/assemble & scale physics.

## [1.2.0] - 2026-12-11

### Added
- **Unified Exploding Isometric Project Visual System (`ProjectVisualBanner`):** Standardized all 14 project cards and modal headers onto a single cohesive 30° isometric hardware blueprint grammar where 4 architectural 3D modules physically disassemble (explode apart) and dock (assemble together) while scaling the central domain reactor core, plus a global **Explode All (14) / Assemble All (14)** control.
- **Explodable Aegis Nexus Brand Core (`ExplodableBrandCore`):** Above-the-fold Hero interactive stage that disassembles the `H · A · O` SVG monogram into its 4 labeled architectural layers (`routes`, `controllers`, `services · vector`, `repos`) and reassembles magnetically.
- **Continuous Scroll-Scale Depth & Focus-Lens Scaling (`KineticSection`):** Smooth scroll-driven viewport scaling (`0.92 → 1.0 → 0.93`), radial exploded-to-assembled card entrances, interactive Explode/Assemble toggles on the Architecture Pipeline and Career 3D Isometric Stack, and focus-lens scaling (growing focused cards while receding neighbors) across Skills, Projects, Isometric Slabs, and the 8-photo Life Bento.

## [1.1.0] - 2026-12-11

### Added
- **Kinetic Scroll Choreography (`ScrollProgressSpine` & `TechMarqueeRibbon`):** Continuous spring-driven top progress rail, desktop section waypoint spine with live percentage counter, and dual-track counter-scrolling technical marquee.
- **Bespoke Visual Project Schematics (`ProjectVisualBanner`):** Custom animated SVG schematics and framed architecture diagram previews across all 14 project cards and the Architecture Inspector modal (Zero-Knowledge vault rings, FTTH dBm optical waveform, SQL KPI chart, 16-bar RAG equalizer, cosine constellation, OCEAN bars, and Mini-SOC radar).
- **Interactive Layer Packet Simulator (`LivePipelineVisualizer`):** Live request packet trace simulator inside the Architecture Workbench with stage latency telemetry.
- **3D Perspective Hero & Isometric Stack Inspector (`IsometricStackPreview`):** Pointer-reactive 3D perspective stage and count-up telemetry in the Hero, plus an animated 4-slab isometric layer inspector in the Career section and scroll-choreographed photo Bento cards.

### Removed
- Streamlined the Career section to focus exclusively on active software engineering roles without public CV reference blocks.

## [1.0.0] - 2026-12-07

### Added
- **Spec-First Architecture & Design System:** Formal requirements (`requirements/requirements.md`) and dual-theme *Kinetic Architectural Atelier* specification (`DESIGN.md`).
- **Bespoke SVG Personal Brand System («Aegis Nexus»):** Mathematical `H · A · O` architectural monogram (`logo-mark.svg`), custom geometric vector wordmark (`logo-lockup.svg`), adaptive OS-theme favicon (`favicon.svg`), and animated `BrandLogo` React component.
- **Kinetic Hero & Vector Topology Engine:** Above-the-fold hero pairing editorial portrait (`hnk.jpeg`), live Guatemala City (`UTC-6`) clock, verified telemetry counters, and a 60 FPS DPR-aware `VectorTopologyCanvas` honoring `prefers-reduced-motion`.
- **Real-Time Bilingual (`ES` / `EN`) & Dual-Theme (`Dark` / `Light`) Experience:** Instant localization across 100% of interface strings and content, paired with WCAG AA+ dark and light themes and a `Ctrl+K` Command Palette.
- **Interactive 4-Layer Architecture Workbench:** Live execution pipeline visualizer connecting 18 verified technologies directly to proof repositories on GitHub.
- **Live-Synchronized GitHub Project Showcase:** Curated showcase of 14 flagship & recent repositories (`Prisma Vault v0.3.1`, `Orion Link`, `Sibila Desk`, `Ecosfera`, `QTrail`, `Lueurfle`, `NightOwl`, `Minerva Lib`, `KarenFlix`, `Tessa`, `Lotus Neo`, `TechZone`, `MasterPass`, `Node Express Core`) with deep-dive Architecture Inspector modal and live `api.github.com` sync.
- **Verified Career & Human Balance Bento:** Software engineering timeline (2 active backend experiences, 2 academic programs including 2,100 intensive hours at Campuslands, and adaptive capabilities) plus 8-photo asymmetric Bento gallery with accessible Lightbox.
- **Automated Quality & CI/CD:** Vitest veracity & ES/EN parity test suite and GitHub Actions workflow deploying production builds to GitHub Pages.
