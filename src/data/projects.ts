import type { ProjectItem } from '../types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'prisma-vault',
    repoName: 'prisma-vault',
    title: {
      es: 'Prisma Vault — Bóveda Digital Zero-Knowledge (E2EE)',
      en: 'Prisma Vault — Zero-Knowledge E2EE Digital Vault',
    },
    tagline: {
      es: 'Monorepo TypeScript v0.3.1 con cifrado cliente XChaCha20-Poly1305, Argon2id y WebAuthn/FIDO2',
      en: 'TypeScript v0.3.1 monorepo featuring client-side XChaCha20-Poly1305, Argon2id, and WebAuthn/FIDO2',
    },
    categories: ['security', 'fullstack', 'backend', 'databases'],
    featured: true,
    year: '2026',
    pushedAt: '2026-12-02',
    statusLabel: {
      es: 'Monorepo v0.3.1 · Zero-Knowledge',
      en: 'Monorepo v0.3.1 · Zero-Knowledge',
    },
    summary: {
      es: 'Bóveda personal de conocimiento cero (cifrado de extremo a extremo en el navegador) para resguardar credenciales, semillas 2FA/TOTP, llaves criptográficas y documentos críticos (hasta 50 MB), diseñada para recuperación ante pérdida o robo de dispositivos sin depender de SMS.',
      en: 'Personal Zero-Knowledge (client-side E2EE) digital vault engineered to safeguard credentials, TOTP/2FA seeds, cryptographic keys, and critical documents (up to 50 MB), enabling device-loss recovery without SMS dependency.',
    },
    architecture: {
      es: 'Monorepo pnpm workspaces con aislamiento estricto por regla ESLint entre packages/crypto (Web Worker Argon2id 64 MiB + HKDF-SHA-256 + XChaCha20-Poly1305 + llave BIP-39 de 24 palabras + Dead Man’s Switch X25519), apps/api (Express 5 TypeScript, JWT Ed25519, PostgreSQL 17 con RLS en 6 tablas + Prisma + Redis 7) y apps/web (React 19 + Vite 6 + Tailwind v4).',
      en: 'pnpm workspace monorepo enforcing strict ESLint boundary isolation across packages/crypto (Web Worker Argon2id 64 MiB + HKDF-SHA-256 + XChaCha20-Poly1305 + 24-word BIP-39 Recovery Key + X25519 Dead Man’s Switch), apps/api (Express 5 TypeScript, Ed25519 JWT, PostgreSQL 17 with 6-table RLS + Prisma + Redis 7), and apps/web (React 19 + Vite 6 + Tailwind v4).',
    },
    highlights: [
      {
        es: 'Cifrado streaming en bloques de 1 MiB con XChaCha20-Poly1305 + AAD ejecutado en Web Workers dedicados.',
        en: '1 MiB chunked streaming encryption using XChaCha20-Poly1305 + AAD isolated inside dedicated Web Workers.',
      },
      {
        es: 'Autenticación multifactor FIDO2/WebAuthn + TOTP y tokens Ed25519 con rotación de cookies HttpOnly.',
        en: 'FIDO2/WebAuthn + TOTP multi-factor authentication backed by Ed25519 JWTs and rotating HttpOnly refresh cookies.',
      },
      {
        es: 'PostgreSQL 17 con separación database/{ddl,dml,dql}, políticas Row-Level Security (RLS) y trigger de auditoría inmutable.',
        en: 'PostgreSQL 17 structured under database/{ddl,dml,dql} with Row-Level Security (RLS) policies and immutable audit triggers.',
      },
    ],
    technologies: [
      'TypeScript',
      'React 19',
      'Express 5',
      'PostgreSQL 17',
      'Prisma ORM',
      'Redis 7',
      'Argon2id',
      'XChaCha20-Poly1305',
      'WebAuthn/FIDO2',
      'Docker',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/prisma-vault',
    topologyNodes: [
      { es: 'React 19 + Worker E2EE', en: 'React 19 + Worker E2EE' },
      { es: 'Guardia WebAuthn + Ed25519', en: 'WebAuthn + Ed25519 Guard' },
      { es: 'API Express 5 TS', en: 'Express 5 TS API' },
      { es: 'PostgreSQL 17 RLS + Redis', en: 'PostgreSQL 17 RLS + Redis' },
    ],
  },
  {
    id: 'orion-link',
    repoName: 'orion-link-backend',
    title: {
      es: 'Orion Link — CRM de Soporte Técnico y Operaciones ISP (FTTH)',
      en: 'Orion Link — FTTH ISP Technical Support & NOC CRM',
    },
    tagline: {
      es: 'Ecosistema Fullstack 100% OOP (Express 5 + MySQL 8 InnoDB + Frontend Bitema NOC)',
      en: '100% OOP Fullstack Ecosystem (Express 5 + MySQL 8 InnoDB + Dual-Theme NOC UI)',
    },
    categories: ['fullstack', 'backend', 'databases', 'security'],
    featured: true,
    year: '2026',
    pushedAt: '2026-12-01',
    statusLabel: {
      es: 'Producción · Railway + Netlify',
      en: 'In Production · Railway + Netlify',
    },
    summary: {
      es: 'Plataforma empresarial desacoplada para operadores de fibra óptica FTTH/GPON: gestión de suscriptores, diagnóstico óptico remoto (telemetría OLT → NAP → ONU en dBm), correlación automática de caídas masivas y despacho de cuadrillas en campo.',
      en: 'Decoupled enterprise platform for FTTH/GPON fiber-optic ISPs covering subscriber management, remote optical diagnostics (OLT → NAP → ONU dBm telemetry), automated mass-outage correlation, and field crew dispatch.',
    },
    architecture: {
      es: 'Backend 100% OOP en Node.js 20+ ESM y Express 5 con clases base abstractas (BaseRepository/Service/Controller/DTO), contenedor DI, MySQL 8.0 InnoDB (13 tablas, triggers y procedimientos sp_run_remote_diagnostic / sp_complete_dispatch_order), JWT dual (HttpOnly + Bearer) con revocación jti, RBAC de 4 roles y frontend OOP polimórfico.',
      en: '100% OOP Node.js 20+ ESM and Express 5 backend built on abstract base layers (BaseRepository/Service/Controller/DTO) with DI container, MySQL 8.0 InnoDB (13 tables, triggers, stored procedures), dual HttpOnly + Bearer JWT with jti revocation, 4-role RBAC, and polymorphic OOP frontend workspaces.',
    },
    highlights: [
      {
        es: 'Lógica NOC automatizada: ≥ 3 ONUs en estado LOS sobre la misma caja NAP disparan alerta de avería masiva.',
        en: 'Automated NOC engine: ≥ 3 ONUs reporting LOS on the same NAP enclosure automatically trigger mass-outage incidents.',
      },
      {
        es: 'Cierre de órdenes de campo exige certificación de potencia óptica válida (-14.00 a -25.00 dBm) en procedimiento SQL.',
        en: 'Field dispatch closure enforces optical power certification (-14.00 to -25.00 dBm) directly at the SQL procedure boundary.',
      },
      {
        es: 'Frontend desacoplado con 9 vistas HTML, patrón Strategy por rol y protección anti-bfcache tras cierre de sesión.',
        en: 'Decoupled 9-view frontend implementing role-based Strategy workspaces and anti-bfcache session protection.',
      },
    ],
    technologies: [
      'Node.js 20+ ESM',
      'Express 5 OOP',
      'MySQL 8 InnoDB',
      'JWT + HttpOnly',
      'Swagger UI',
      'Vanilla JS OOP',
      'Bruno',
      'Docker Compose',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/orion-link-backend',
    demoUrl: 'https://orion-link.netlify.app',
    liveEndpoints: [
      {
        label: { es: 'Demo Web (Netlify)', en: 'Live Web App (Netlify)' },
        url: 'https://orion-link.netlify.app',
        kind: 'app',
      },
      {
        label: { es: 'Swagger API Docs', en: 'Swagger API Docs' },
        url: 'https://orion-link-backend-production.up.railway.app/api-docs',
        kind: 'docs',
      },
    ],
    sisterRepos: [
      {
        label: 'orion-link-frontend',
        url: 'https://github.com/Anderson-Oloroso/orion-link-frontend',
      },
    ],
    topologyNodes: [
      { es: 'Workspaces NOC por Rol', en: 'NOC Role Workspaces' },
      { es: 'JWT Dual + RBAC 4 Roles', en: 'Dual JWT + 4-Role RBAC' },
      { es: 'Núcleo Express 5 OOP', en: 'Express 5 OOP Core' },
      { es: 'MySQL 8 (13 Tablas + SPs)', en: 'MySQL 8 (13 Tables + SPs)' },
    ],
  },
  {
    id: 'sibila-desk-backend',
    repoName: 'sibila-desk-backend',
    title: {
      es: 'Sibila Desk — Backend OOP de Soporte IT y Conocimiento RAG',
      en: 'Sibila Desk — OOP IT Support & Grounded RAG Backend',
    },
    tagline: {
      es: 'API REST Express 5 OOP + MySQL 8 InnoDB (7 KPIs SQL) + Qdrant Cloud 3072-dim + n8n Gemini',
      en: 'Express 5 OOP REST API + MySQL 8 InnoDB (7 SQL KPIs) + Qdrant Cloud 3072-dim + n8n Gemini',
    },
    categories: ['backend', 'ai_rag', 'databases', 'fullstack'],
    featured: true,
    year: '2026',
    pushedAt: '2026-12-02',
    statusLabel: {
      es: 'Producción · Railway + Qdrant Cloud',
      en: 'In Production · Railway + Qdrant Cloud',
    },
    summary: {
      es: 'Capa central de datos relacionales y API REST para gestión de incidentes de soporte IT, analítica SQL en tiempo real y asistente técnico fundamentado en base de conocimiento verificada.',
      en: 'Central relational data layer and REST API powering IT incident management, real-time SQL analytics, and an AI support assistant grounded strictly in verified knowledge articles.',
    },
    architecture: {
      es: 'Arquitectura 100% OOP por capas en Node.js 20+ ESM y Express 5 conectada a MySQL 8 InnoDB (13 tablas, 2 triggers, 3 procedimientos almacenados, 7 índices), sincronización 1:1 con Qdrant Cloud (3072 dimensiones Cosine) mediante QdrantSyncAdapter y orquestación n8n con Google Gemini.',
      en: '100% OOP layered Node.js 20+ ESM and Express 5 backend backed by MySQL 8 InnoDB (13 tables, 2 triggers, 3 stored procedures, 7 indexes), 1:1 Qdrant Cloud synchronization (3072-dim Cosine) via QdrantSyncAdapter, and n8n + Google Gemini RAG workflows.',
    },
    highlights: [
      {
        es: '7 indicadores KPI calculados en SQL mediante patrón Strategy y procedimientos almacenados.',
        en: '7 operational KPIs computed directly in SQL via Strategy pattern and stored procedures.',
      },
      {
        es: 'Auditoría de consistencia 1:1 entre artículos relacionales en MySQL y vectores en Qdrant Cloud.',
        en: '1:1 consistency auditing between relational knowledge records in MySQL and 3072-dim vectors in Qdrant Cloud.',
      },
      {
        es: 'Gobernanza con JWT HS256, bcrypt, Helmet, validador estricto SemVer 2.0.0 y documentación OpenAPI 3.0.3.',
        en: 'Boundary governance enforcing HS256 JWT, bcrypt, Helmet, SemVer 2.0.0 startup validation, and OpenAPI 3.0.3 docs.',
      },
    ],
    technologies: [
      'Node.js ESM',
      'Express 5 OOP',
      'MySQL 8 InnoDB',
      'Qdrant Cloud',
      'n8n',
      'Google Gemini',
      'JWT & Helmet',
      'OpenAPI 3.0',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/sibila-desk-backend',
    demoUrl: 'https://sibila-frontend-production-befe5b45.up.railway.app',
    liveEndpoints: [
      {
        label: { es: 'Aplicación Web (Railway)', en: 'Live Web App (Railway)' },
        url: 'https://sibila-frontend-production-befe5b45.up.railway.app',
        kind: 'app',
      },
      {
        label: { es: 'Swagger OpenAPI 3.0', en: 'Swagger OpenAPI 3.0' },
        url: 'https://sibila-backend-production.up.railway.app/api/docs',
        kind: 'docs',
      },
    ],
    topologyNodes: [
      { es: 'Cliente Soporte IT', en: 'IT Support Client' },
      { es: 'Guardia JWT + SemVer', en: 'JWT + SemVer Guard' },
      { es: 'Express 5 + KPIs SQL', en: 'Express 5 + SQL KPIs' },
      { es: 'MySQL 8 ↔ Qdrant 3072d', en: 'MySQL 8 ↔ Qdrant 3072d' },
    ],
  },
  {
    id: 'ecosfera',
    repoName: 'ecosfera',
    title: {
      es: 'Ecosfera — Estudio RAG Musical con SQLite Nativo y Gemini',
      en: 'Ecosfera — Conversational Music RAG Studio on Native SQLite',
    },
    tagline: {
      es: 'Node.js 22+ ESM con node:sqlite vectorial, embeddings Gemini (768d), caché LRU y YouTube',
      en: 'Node.js 22+ ESM featuring vector node:sqlite, Gemini embeddings (768d), LRU caches, and YouTube',
    },
    categories: ['ai_rag', 'backend', 'fullstack'],
    featured: true,
    year: '2026',
    pushedAt: '2026-11-27',
    statusLabel: {
      es: 'App Completa · Node.js 22+ Nativo',
      en: 'Complete App · Native Node.js 22+',
    },
    summary: {
      es: 'Aplicación web modular que integra búsqueda vectorial sobre SQLite nativo, embeddings de Google Gemini y reproducción embebida de YouTube a través de un chat conversacional y un estudio técnico RAG de 4 etapas.',
      en: 'Modular web platform combining native SQLite vector storage, Google Gemini embeddings, and embedded YouTube playback across a conversational music assistant and a transparent 4-stage RAG inspection studio.',
    },
    architecture: {
      es: 'Persistencia local con node:sqlite (tablas knowledge_documents, music_tracks con BLOB de embeddings de 768 dimensiones y query_logs), @google/genai con cadena de respaldo de modelos, cachés LRU en RAM para ahorro de tokens y compuerta determinista contra consultas fuera de dominio.',
      en: 'Native node:sqlite storage (knowledge_documents, 768-dim BLOB embeddings on music_tracks, and query_logs), @google/genai with automatic model fallback, in-RAM LRU caches for zero-token repeat hits, and deterministic out-of-domain gating.',
    },
    highlights: [
      {
        es: 'Doble interfaz bitema sin dependencias externas: modo conversacional (#view-chat) y laboratorio RAG (#view-studio).',
        en: 'Zero-dependency dual-theme UI pairing a conversational player (#view-chat) with a 4-stage RAG inspector (#view-studio).',
      },
      {
        es: 'Optimización de latencia y cuota: caché LRU en RAM (128 embeddings / 64 respuestas) y rechazo sin gastar tokens fuera de catálogo.',
        en: 'Latency & quota optimization via in-RAM LRU caches (128 embeddings / 64 responses) and zero-LLM out-of-domain gating.',
      },
    ],
    technologies: [
      'Node.js 22+ ESM',
      'node:sqlite',
      '@google/genai',
      'gemini-embedding-2',
      'HTML5 & CSS3',
      'YouTube Embed',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/ecosfera',
    topologyNodes: [
      { es: 'Chat & Estudio 4 Etapas', en: 'Chat & 4-Stage Studio' },
      { es: 'Compuerta Caché LRU RAM', en: 'In-RAM LRU Cache Gate' },
      { es: 'Embedding Gemini 768d', en: 'Gemini Embedding 768d' },
      { es: 'BLOBs node:sqlite Nativo', en: 'Native node:sqlite BLOBs' },
    ],
  },
  {
    id: 'qtrail',
    repoName: 'qtrail',
    title: {
      es: 'QTrail — Notas con Búsqueda Semántica Híbrida en Qdrant',
      en: 'QTrail — Hybrid Semantic Vector Search Notes',
    },
    tagline: {
      es: 'API REST por capas en Express 5 con Qdrant y filtrado híbrido por payload + Gemini',
      en: 'Layered Express 5 REST API powered by Qdrant vector similarity and hybrid payload filtering',
    },
    categories: ['ai_rag', 'backend', 'databases'],
    featured: true,
    year: '2026',
    pushedAt: '2026-11-24',
    statusLabel: {
      es: 'Fullstack · Express 5 + Qdrant',
      en: 'Fullstack · Express 5 + Qdrant',
    },
    summary: {
      es: 'Aplicación web y API REST para gestión de notas personales con recuperación semántica por significado combinada con filtros indexados de palabras clave sobre Qdrant.',
      en: 'Personal knowledge web app and REST API pairing meaning-based semantic retrieval with indexed keyword payload filtering in Qdrant.',
    },
    architecture: {
      es: 'Separación estricta routes → controllers → services → repositories en Express 5 con middleware centralizado AppError, SDK oficial @google/genai (gemini-embedding-001), cliente REST de Qdrant e interfaz bitema en Vanilla JS ESM.',
      en: 'Strict routes → controllers → services → repositories separation in Express 5 with centralized AppError middleware, official @google/genai (gemini-embedding-001), Qdrant REST client, and dual-theme Vanilla JS ESM frontend.',
    },
    highlights: [
      {
        es: 'Búsqueda híbrida que combina similitud coseno vectorial con índices de payload por etiquetas/keywords.',
        en: 'Hybrid retrieval combining cosine vector similarity with indexed payload keyword filters.',
      },
      {
        es: 'Referente propio de arquitectura limpia por capas documentada y validada.',
        en: 'Reference implementation of clean layered Express 5 service decoupling.',
      },
    ],
    technologies: [
      'Node.js',
      'Express 5',
      'Qdrant',
      'Google Gemini API',
      'Vanilla JS ESM',
      'CSS3 Dual-Theme',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/qtrail',
    topologyNodes: [
      { es: 'UI Bitema de Notas', en: 'Dual-Theme Notes UI' },
      { es: 'API Express 5 por Capas', en: 'Express 5 Layered API' },
      { es: 'gemini-embedding-001', en: 'gemini-embedding-001' },
      { es: 'Payload Híbrido Qdrant', en: 'Qdrant Hybrid Payload' },
    ],
  },
  {
    id: 'lueurfle-ecosystem',
    repoName: 'lueurfle-backend',
    title: {
      es: 'Lueurfle — Ecosistema Tri-Repositorio Tutor Francés RAG',
      en: 'Lueurfle — 3-Repository French Pedagogical RAG Ecosystem',
    },
    tagline: {
      es: 'UI OOP + API Gateway Express 5 + Pipeline RAG n8n & Qdrant (3072d) con personalidad OCEAN',
      en: 'OOP UI + Express 5 API Gateway + n8n & Qdrant (3072d) RAG Pipeline with OCEAN Persona',
    },
    categories: ['ai_rag', 'fullstack', 'backend', 'databases'],
    featured: true,
    year: '2026',
    pushedAt: '2026-11-26',
    statusLabel: {
      es: 'Ecosistema 3 Repos · Dockerizado',
      en: '3-Repo Ecosystem · Dockerized',
    },
    summary: {
      es: 'Plataforma educativa desacoplada en tres repositorios independientes para tutoría de francés (FLE) con comandos por nivel (/basico, /intermedio, /avanzado), ingesta validada de material PDF y personalidad pedagógica OCEAN.',
      en: 'Three-repository decoupled educational platform for French (FLE) tutoring featuring proficiency slash commands (/basico, /intermedio, /avanzado), validated PDF ingestion, and OCEAN pedagogical persona modeling.',
    },
    architecture: {
      es: 'Separación por dominio en lueurfle-frontend (Vanilla JS OOP + nginx:alpine), lueurfle-backend (Express 5 OOP, GuardrailService anti-injection, validación binaria %PDF-, Zod, Helmet, Bruno y node:test) y lueurfle-n8n-rag (3 flujos n8n versionados + colección Qdrant 3072-dim Cosine).',
      en: 'Domain-isolated across lueurfle-frontend (Vanilla JS OOP + nginx:alpine), lueurfle-backend (Express 5 OOP, anti-injection GuardrailService, binary %PDF- header validation, Zod, Helmet, Bruno, node:test), and lueurfle-n8n-rag (3 versioned n8n workflows + 3072-dim Cosine Qdrant provisioner).',
    },
    highlights: [
      {
        es: 'Validación binaria de cabecera %PDF- y GuardrailService antes de invocar webhooks de ingesta o inferencia.',
        en: 'Binary %PDF- magic-byte validation and prompt-injection GuardrailService prior to n8n webhook execution.',
      },
      {
        es: 'Aprovisionador idempotente OOP de colección Qdrant (lueurfle_french_3072) y suite automatizada con node:test.',
        en: 'Idempotent OOP Qdrant collection provisioner (lueurfle_french_3072) backed by automated node:test suites.',
      },
    ],
    technologies: [
      'Node.js 20+ ESM',
      'Express 5 OOP',
      'Qdrant 3072d',
      'n8n',
      'Google Gemini',
      'Zod & Helmet',
      'Docker Compose',
      'Bruno',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/lueurfle-backend',
    sisterRepos: [
      {
        label: 'lueurfle-frontend',
        url: 'https://github.com/Anderson-Oloroso/lueurfle-frontend',
      },
      {
        label: 'lueurfle-n8n-rag',
        url: 'https://github.com/Anderson-Oloroso/lueurfle-n8n-rag',
      },
    ],
    topologyNodes: [
      { es: 'UI Web Lueur OOP', en: 'Lueur OOP Web UI' },
      { es: 'Guardrail + Filtro %PDF-', en: 'Guardrail + %PDF- Gate' },
      { es: 'Flujos Agente n8n', en: 'n8n Agent Workflows' },
      { es: 'Qdrant 3072d Cosine', en: 'Qdrant 3072d Cosine' },
    ],
  },
  {
    id: 'nightowl',
    repoName: 'nightowl',
    title: {
      es: 'NightOwl — Diseño Arquitectónico Mini-SOC para APIs',
      en: 'NightOwl — Mini-SOC API Security Architecture Blueprint',
    },
    tagline: {
      es: 'Especificación arquitectónica y backlog técnico para auditoría continua OWASP API + RAG',
      en: 'Architectural specification and engineering backlog for continuous OWASP API auditing + RAG',
    },
    categories: ['security', 'backend', 'ai_rag'],
    featured: false,
    year: '2026',
    pushedAt: '2026-12-05',
    statusLabel: {
      es: 'Arquitectura & Backlog Spec-First',
      en: 'Architecture & Spec-First Backlog',
    },
    isSpecPhase: true,
    summary: {
      es: 'Especificación de ingeniería (9 documentos técnicos en docs/) para una plataforma defensiva Mini-SOC de monitoreo de seguridad en APIs previa verificación de propiedad por DNS TXT o .well-known.',
      en: 'Comprehensive Spec-First engineering blueprint (9 architecture specifications in docs/) for a defensive Mini-SOC API security monitoring platform enforcing DNS TXT / .well-known ownership verification.',
    },
    architecture: {
      es: 'Diseño híbrido documentado antes de codificar: nightowl-api (Node.js 24 LTS, Express 5, TypeScript), nightowl-scanner (Python 3.13 FastAPI + sonda C++ owlprobe), PostgreSQL 17 (event_outbox HMAC + triggers PL/pgSQL), MongoDB 8.0, Qdrant (base OWASP API Top 10) y alertas con n8n + Gemini.',
      en: 'Pre-code Spec-First blueprint defining nightowl-api (Node.js 24 LTS, Express 5, TypeScript), nightowl-scanner (Python 3.13 FastAPI + C++ owlprobe probe), PostgreSQL 17 (HMAC event_outbox + PL/pgSQL triggers), MongoDB 8.0, Qdrant (OWASP API Top 10 KB), and n8n + Gemini remediation alerts.',
    },
    highlights: [
      {
        es: '9 documentos de arquitectura (ARCHITECTURE, SECURITY, DECISIONS, IA_CONTENT, ROADMAP, STACK_TECH, TASK) listos para implementación.',
        en: '9 formal engineering specification documents covering security boundaries, ADRs, RAG schema, and task breakdown.',
      },
      {
        es: 'Deduplicación criptográfica de hallazgos por huella SHA-256 y verificación obligatoria de dominio propio.',
        en: 'SHA-256 finding deduplication design paired with mandatory domain ownership verification.',
      },
    ],
    technologies: [
      'Spec-First Architecture',
      'TypeScript',
      'Express 5',
      'Python FastAPI',
      'C++ Probe Design',
      'PostgreSQL 17',
      'Qdrant OWASP KB',
      'n8n',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/nightowl',
    topologyNodes: [
      { es: 'Verificación Propiedad DNS', en: 'DNS Ownership Check' },
      { es: 'Spec API + Escáner', en: 'API + Scanner Spec' },
      { es: 'PostgreSQL + MongoDB', en: 'PostgreSQL + MongoDB' },
      { es: 'Qdrant Base OWASP RAG', en: 'Qdrant OWASP RAG' },
    ],
  },
  {
    id: 'minerva-ecosystem',
    repoName: 'minerva-backend',
    title: {
      es: 'Minerva Lib — Sistema Empresarial de Biblioteca y Ventas',
      en: 'Minerva Lib — Enterprise Library & Bookstore Platform',
    },
    tagline: {
      es: 'Ecosistema Fullstack (Express 5 + MySQL 8 + JWT/Passport + Docker + Frontend Desplegado)',
      en: 'Fullstack Ecosystem (Express 5 + MySQL 8 + JWT/Passport + Docker + Live Web Frontend)',
    },
    categories: ['fullstack', 'backend', 'databases', 'security'],
    featured: false,
    year: '2026',
    pushedAt: '2026-11-09',
    statusLabel: {
      es: 'Demo Activa · Netlify + Render/Aiven',
      en: 'Live Demo · Netlify + Render/Aiven',
    },
    summary: {
      es: 'Solución integral desacoplada para administración de bibliotecas y librerías: catálogo relacional, control de cuentas con validación de DPI, préstamos con estado físico de ejemplares y ventas.',
      en: 'Decoupled library and bookstore platform managing relational catalogs, ID-validated reader accounts, physical condition loan tracking, and book sales.',
    },
    architecture: {
      es: 'API REST en Node.js ESM + Express 5 con Connection Pools en MySQL 8, triggers y procedimientos almacenados, Passport JWT, bcrypt, express-validator, express-rate-limit, validación SemVer al arranque, colección Bruno y frontend modular RBAC.',
      en: 'Node.js ESM + Express 5 REST API with MySQL 8 Connection Pools, triggers and stored procedures, Passport JWT, bcrypt, express-validator, express-rate-limit, startup SemVer check, Bruno test suite, and RBAC frontend.',
    },
    highlights: [
      {
        es: 'Diagrama técnico de arquitectura real y colección completa de contratos HTTP en bruno/minerva-lib.',
        en: 'Includes verified architecture diagram and complete Git-versioned Bruno HTTP test collection.',
      },
      {
        es: 'Interfaz web en producción adaptada dinámicamente según rol administrador o lector.',
        en: 'Deployed web client dynamically adapting controls across administrator and reader roles.',
      },
    ],
    technologies: [
      'Node.js ESM',
      'Express 5',
      'MySQL 8',
      'Passport JWT',
      'bcrypt',
      'Docker Compose',
      'Bruno',
      'Netlify',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/minerva-backend',
    demoUrl: 'https://minerva-lib.netlify.app/',
    liveEndpoints: [
      {
        label: { es: 'Demo Web (Netlify)', en: 'Live Web App (Netlify)' },
        url: 'https://minerva-lib.netlify.app/',
        kind: 'app',
      },
    ],
    sisterRepos: [
      {
        label: 'minerva-lib (Frontend)',
        url: 'https://github.com/Anderson-Oloroso/minerva-lib',
      },
    ],
    topologyNodes: [
      { es: 'UI Web Minerva RBAC', en: 'Minerva RBAC Web UI' },
      { es: 'Passport JWT + Rate Limit', en: 'Passport JWT + Rate Limit' },
      { es: 'Servicios Express 5', en: 'Express 5 Services' },
      { es: 'MySQL 8 Pools + Triggers', en: 'MySQL 8 Pools + Triggers' },
    ],
  },
  {
    id: 'karenflix-backend',
    repoName: 'karenflix-backend',
    title: {
      es: 'KarenFlix — API REST de Catálogo Multimedia y Ranking Ponderado',
      en: 'KarenFlix — Media Catalog & Time-Decayed Ranking API',
    },
    tagline: {
      es: 'Node.js 20+ ESM + Express + MySQL 8 InnoDB con transacciones ACID, Passport JWT y Swagger',
      en: 'Node.js 20+ ESM + Express + MySQL 8 InnoDB featuring ACID transactions, Passport JWT, and Swagger',
    },
    categories: ['backend', 'databases', 'security'],
    featured: false,
    year: '2026',
    pushedAt: '2026-11-05',
    statusLabel: {
      es: 'API Completa · Docker + OpenAPI',
      en: 'Complete API · Docker + OpenAPI',
    },
    summary: {
      es: 'API REST para comunidad multimedia (cine, anime y series) con flujos de aprobación de catálogo, reseñas, reacciones like/dislike, favoritos y algoritmo de ranking ponderado.',
      en: 'Community media REST API (film, anime, and series) handling catalog moderation workflows, user reviews, like/dislike reactions, favorites, and weighted ranking scores.',
    },
    architecture: {
      es: 'Transacciones MySQL2/promise InnoDB, Passport JWT con verificación de versión de token y estado de usuario en base de datos, límites de tasa diferenciados (100 global / 20 auth), Swagger UI (/api-docs) y Docker Compose.',
      en: 'ACID MySQL2/promise InnoDB transactions, Passport JWT verifying live user status and token version revocation in DB, tiered rate limits (100 global / 20 auth), Swagger UI (/api-docs), and Docker Compose.',
    },
    highlights: [
      {
        es: 'Fórmula de ranking ponderado: 70% calificación con decaimiento temporal (vida media 180 días), 20% ratio de likes y 10% recencia.',
        en: 'Weighted ranking engine combining 70% time-decayed rating (180-day half-life), 20% like ratio, and 10% review recency.',
      },
    ],
    technologies: [
      'Node.js 20+ ESM',
      'Express',
      'MySQL 8 InnoDB',
      'Passport JWT',
      'Swagger / OpenAPI',
      'express-rate-limit',
      'Docker Compose',
    ],
    repoUrl: 'https://github.com/Anderson-Oloroso/karenflix-backend',
    topologyNodes: [
      { es: 'Petición Swagger / Cliente', en: 'Swagger / Client Request' },
      { es: 'Rate Limit por Nivel + JWT', en: 'Tiered Rate Limit + JWT' },
      { es: 'Ranking Decaimiento Temporal', en: 'Time-Decay Ranking Core' },
      { es: 'MySQL 8 ACID InnoDB', en: 'MySQL 8 ACID InnoDB' },
    ],
  },
  {
    id: 'tessa',
    repoName: 'tessa',
    title: {
      es: 'Tessa — Asistente Empresarial RAG con Memoria en MongoDB',
      en: 'Tessa — Enterprise RAG Assistant with MongoDB Memory',
    },
    tagline: {
      es: 'Pipeline n8n + Qdrant + Google Gemini 3.5 Flash + historial conversacional en MongoDB',
      en: 'n8n pipeline + Qdrant + Google Gemini 3.5 Flash + MongoDB conversational persistence',
    },
    categories: ['ai_rag', 'databases'],
    featured: false,
    year: '2026',
    pushedAt: '2026-11-23',
    statusLabel: {
      es: 'Flujos n8n + Base PDF Verificada',
      en: 'n8n Workflows + Verified PDF KB',
    },
    summary: {
      es: 'Asistente virtual RAG para la tienda tecnológica Tech Solutions, entrenado sobre documentos oficiales de precios, descuentos y políticas de devolución con rechazo estricto fuera de contexto.',
      en: 'Grounded RAG virtual assistant for Tech Solutions retail store, indexing official pricing, discount, and return policy PDFs with strict out-of-domain refusal.',
    },
    architecture: {
      es: 'Dos flujos desacoplados en n8n (ingesta PDF a vectores en colección Qdrant tech_solutions e inferencia conversacional con Gemini 3.5 Flash), System Prompt de rol inalterable y memoria multi-turno en MongoDB.',
      en: 'Two decoupled n8n workflows (PDF-to-Qdrant vector ingestion into tech_solutions and conversational RAG via Gemini 3.5 Flash) backed by an immutable System Prompt and multi-turn MongoDB chat history.',
    },
    highlights: [
      {
        es: 'Cero respuestas improvisadas fuera de las políticas reales indexadas en Qdrant.',
        en: 'Zero improvised claims outside the verified store policy documents indexed in Qdrant.',
      },
    ],
    technologies: ['n8n', 'Qdrant', 'Google Gemini', 'MongoDB', 'RAG'],
    repoUrl: 'https://github.com/Anderson-Oloroso/tessa',
    topologyNodes: [
      { es: 'PDFs Políticas Tienda', en: 'Store Policy PDFs' },
      { es: 'Ingesta & Agente n8n', en: 'n8n Ingestion & Agent' },
      { es: 'Qdrant tech_solutions', en: 'Qdrant tech_solutions' },
      { es: 'Memoria Chat MongoDB', en: 'MongoDB Chat Memory' },
    ],
  },
  {
    id: 'lotusneo',
    repoName: 'lotusneo',
    title: {
      es: 'Lotus Neo — Laboratorio de Ingeniería de Software',
      en: 'Lotus Neo — Software Engineering Lab Landing',
    },
    tagline: {
      es: 'Portal institucional bilingüe y bitema desplegado en dominio propio lotusneo.dev',
      en: 'Bilingual dual-theme institutional portal live on custom domain lotusneo.dev',
    },
    categories: ['fullstack'],
    featured: false,
    year: '2026',
    pushedAt: '2026-12-02',
    statusLabel: {
      es: 'En Producción · lotusneo.dev',
      en: 'Live · lotusneo.dev',
    },
    summary: {
      es: 'Portal institucional oficial de Lotus Neo (`v2.0.0`) con canvas prismático a 60 FPS, inspector interactivo de 4 capas arquitectónicas, esquemas SVG y enlace directo a devfolio.lotusneo.dev.',
      en: 'Official institutional portal for Lotus Neo (`v2.0.0`) featuring a 60 FPS prism constellation canvas, interactive 4-layer architecture inspector, SVG schematics, and direct devfolio.lotusneo.dev bridge.',
    },
    architecture: {
      es: 'HTML5 semántico con canonical/OpenGraph SEO, Bootstrap 5.3.3 con Subresource Integrity (SRI), canvas 2D DPR-aware (canvas.js), inspector de metodología en 4 capas (main.js), filtro de stack, bitema y ES/EN (i18n.js).',
      en: 'Semantic HTML5 with canonical/OpenGraph SEO, Bootstrap 5.3.3 with Subresource Integrity (SRI), DPR-aware 2D canvas (canvas.js), 4-layer architecture inspector (main.js), stack filter, dual-theme, and ES/EN i18n.',
    },
    highlights: [
      {
        es: 'Ecosistema curado de 3 sistemas núcleo en producción (Minerva-lib, Orion Link, Prisma Vault), cero bundler overhead y dominio propio CNAME.',
        en: 'Curated 3-system live core showcase (Minerva-lib, Orion Link, Prisma Vault), zero bundler overhead, and custom CNAME domain.',
      },
    ],
    technologies: ['HTML5 + SEO', 'CSS3 Tokens', 'JavaScript ES6+', 'Canvas 2D', 'Bootstrap 5 SRI', 'Custom Domain DNS'],
    repoUrl: 'https://github.com/Anderson-Oloroso/lotusneo',
    demoUrl: 'https://lotusneo.dev',
    liveEndpoints: [
      {
        label: { es: 'Visitar lotusneo.dev', en: 'Visit lotusneo.dev' },
        url: 'https://lotusneo.dev',
        kind: 'app',
      },
    ],
    topologyNodes: [
      { es: 'DNS lotusneo.dev', en: 'lotusneo.dev DNS' },
      { es: 'HTML5 Semántico + SRI', en: 'Semantic HTML5 + SRI' },
      { es: 'Tema & i18n ES6', en: 'ES6 Theme & i18n' },
      { es: 'Matriz Central Proyectos', en: 'Project Hub Matrix' },
    ],
  },
  {
    id: 'tech-zone',
    repoName: 'tech-zone',
    title: {
      es: 'TechZone — Arquitectura Relacional SQL-First en PostgreSQL',
      en: 'TechZone — SQL-First PostgreSQL Relational Architecture',
    },
    tagline: {
      es: 'Modelo relacional normalizado con separación estricta ddl/, dml/ (PL/pgSQL) y dql/',
      en: 'Normalized relational model enforcing strict ddl/, dml/ (PL/pgSQL), and dql/ separation',
    },
    categories: ['databases'],
    featured: false,
    year: '2026',
    pushedAt: '2026-09-03',
    statusLabel: {
      es: 'PostgreSQL · Data-First Completo',
      en: 'PostgreSQL · Complete Data-First',
    },
    summary: {
      es: 'Solución de ingeniería de datos en PostgreSQL para control de inventario multi-proveedor, clientes y trazabilidad de ventas de dispositivos tecnológicos.',
      en: 'PostgreSQL data engineering solution governing multi-supplier inventory, customer records, and retail sales traceability.',
    },
    architecture: {
      es: 'Flujo metodológico Data-First: levantamiento de requisitos (requirements/), modelado entidad-relación (diagram/) y scripts SQL desacoplados en script/ddl/, script/dml/ (procedimientos PL/pgSQL) y script/dql/.',
      en: 'Data-First engineering workflow progressing from formal requirements (requirements/) and ER diagramming (diagram/) to decoupled script/ddl/, script/dml/ (PL/pgSQL routines), and script/dql/ analytical queries.',
    },
    highlights: [
      {
        es: 'Separación limpia entre estructura, lógica transaccional PL/pgSQL y reportes de negocio.',
        en: 'Clean isolation between schema DDL, transactional PL/pgSQL procedures, and analytical DQL reporting.',
      },
    ],
    technologies: ['PostgreSQL', 'PL/pgSQL', 'ER Modeling', 'SQL (DDL/DML/DQL)'],
    repoUrl: 'https://github.com/Anderson-Oloroso/tech-zone',
    topologyNodes: [
      { es: 'requirements.md', en: 'requirements.md' },
      { es: 'Diagrama Relacional ER', en: 'ER Relational Diagram' },
      { es: 'Esquema DDL & Índices', en: 'DDL Schema & Indexes' },
      { es: 'PL/pgSQL + Reportes DQL', en: 'PL/pgSQL + DQL Reports' },
    ],
  },
  {
    id: 'master-pass',
    repoName: 'master-pass',
    title: {
      es: 'MasterPass — Bóveda de Escritorio con Criptografía AES-128',
      en: 'MasterPass — AES-128 Cryptographic Desktop Password Vault',
    },
    tagline: {
      es: 'Aplicación Python con cifrado simétrico Fernet (AES-128), PIN SHA-256 y módulo secrets',
      en: 'Python desktop vault using Fernet AES-128 symmetric encryption, SHA-256 PIN, and OS secrets',
    },
    categories: ['security', 'backend'],
    featured: false,
    year: '2026',
    pushedAt: '2026-08-30',
    statusLabel: {
      es: 'App Python · Empaquetable .exe',
      en: 'Python App · Portable .exe Build',
    },
    summary: {
      es: 'Gestor local de contraseñas y generador criptográfico de alta entropía en Python que protege credenciales bajo un PIN maestro sin almacenar texto plano en disco.',
      en: 'Local desktop password vault and high-entropy generator in Python protecting credentials behind a master PIN with zero plaintext disk storage.',
    },
    architecture: {
      es: ' Separación modular entre src/core/security.py (cifrado simétrico AES-128 vía cryptography.fernet, validación unidireccional SHA-256 y entropía del SO con secrets) y src/gui/interface.py (CustomTkinter empaquetable con PyInstaller).',
      en: 'Modular split between src/core/security.py (cryptography.fernet AES-128 encryption, stateless SHA-256 PIN verification, OS-level secrets entropy) and src/gui/interface.py (CustomTkinter buildable via PyInstaller).',
    },
    highlights: [
      {
        es: 'Exposición visual de sesión única y cero persistencia de contraseñas en texto claro.',
        en: 'Single-session credential exposure and zero plaintext persistence on disk.',
      },
    ],
    technologies: ['Python 3.10+', 'AES-128 (Fernet)', 'SHA-256', 'OS secrets', 'CustomTkinter', 'PyInstaller'],
    repoUrl: 'https://github.com/Anderson-Oloroso/master-pass',
    topologyNodes: [
      { es: 'Interfaz CustomTkinter', en: 'CustomTkinter GUI' },
      { es: 'PIN Maestro SHA-256', en: 'SHA-256 Master PIN' },
      { es: 'Generador secrets SO', en: 'OS secrets Generator' },
      { es: 'Bóveda Fernet AES-128', en: 'AES-128 Fernet Vault' },
    ],
  },
  {
    id: 'node-express-core',
    repoName: 'node-express-core',
    title: {
      es: 'Node Express Core — Laboratorio Dockerizado de 6 Módulos Backend',
      en: 'Node Express Core — 6-Module Dockerized Backend Engineering Lab',
    },
    tagline: {
      es: 'Progresión práctica en Node.js 20 ESM + Express 5 + MySQL 8 + Cookies, Rate Limit y Bruno',
      en: 'Progressive Node.js 20 ESM + Express 5 + MySQL 8 lab covering Pools, MVC, Rate Limit, and Bruno',
    },
    categories: ['backend', 'databases', 'security'],
    featured: false,
    year: '2026',
    pushedAt: '2026-10-21',
    statusLabel: {
      es: '6 Servicios Docker · Colecciones Bruno',
      en: '6 Docker Services · Bruno Suites',
    },
    summary: {
      es: 'Entorno reproducible en Docker Compose con 6 módulos ejecutables de forma independiente que cubren desde ciclo HTTP y Connection Pools hasta MVC CRUD y seguridad web.',
      en: 'Reproducible Docker Compose laboratory containing 6 independently runnable services progressing from HTTP lifecycles and Connection Pools to MVC CRUD and API security.',
    },
    architecture: {
      es: 'Contenedores Node.js 20 LTS Alpine ESM conectados a MySQL 8.0, consultas preparadas en mysql2, validación de compatibilidad SemVer, express-rate-limit, express-validator y pruebas en bruno/.',
      en: 'Node.js 20 LTS Alpine ESM containers paired with MySQL 8.0, parameterized mysql2 pools, SemVer compatibility guards, express-rate-limit, express-validator, and Bruno HTTP collections.',
    },
    highlights: [
      {
        es: 'Cada módulo se levanta y verifica de manera aislada con contratos reproducibles en Bruno.',
        en: 'Every module boots and verifies independently against versioned Bruno request suites.',
      },
    ],
    technologies: ['Node.js 20 ESM', 'Express 5', 'MySQL 8', 'Docker Compose', 'SemVer', 'Bruno'],
    repoUrl: 'https://github.com/Anderson-Oloroso/node-express-core',
    topologyNodes: [
      { es: 'Colecciones HTTP Bruno', en: 'Bruno HTTP Suites' },
      { es: 'Rate Limit & Validadores', en: 'Rate Limit & Validators' },
      { es: '6 Módulos Express 5', en: '6 Express 5 Modules' },
      { es: 'Pool MySQL 8 Alpine', en: 'MySQL 8 Alpine Pool' },
    ],
  },
];
