import type { StackDomain, TechSkillItem } from '../types/portfolio';

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'backend',
    title: {
      es: 'Arquitectura Backend & Capas ESM',
      en: 'Backend Architecture & ESM Layers',
    },
    subtitle: {
      es: 'Node.js 20/22+ LTS · Express 5 OOP · Python · TypeScript',
      en: 'Node.js 20/22+ LTS · Express 5 OOP · Python · TypeScript',
    },
    pipelineFormula: {
      es: 'routes → controllers → services → repositories',
      en: 'routes → controllers → services → repositories',
    },
    description: {
      es: 'Servicios desacoplados con programación orientada a objetos, validación estricta de contratos en la frontera (Zod / express-validator), DTOs y manejo centralizado de errores.',
      en: 'Decoupled services built with object-oriented patterns, strict boundary contract validation (Zod / express-validator), DTOs, and centralized error handling.',
    },
    accentColor: '#10B981',
  },
  {
    id: 'data',
    title: {
      es: 'Ingeniería de Datos SQL-First & Vectorial',
      en: 'SQL-First & Vector Data Engineering',
    },
    subtitle: {
      es: 'PostgreSQL · PL/pgSQL · MySQL 8 InnoDB · Qdrant · Redis',
      en: 'PostgreSQL · PL/pgSQL · MySQL 8 InnoDB · Qdrant · Redis',
    },
    pipelineFormula: {
      es: 'requirements/ → diagram/ → ddl/ → dml/ → dql/',
      en: 'requirements/ → diagram/ → ddl/ → dml/ → dql/',
    },
    description: {
      es: 'Modelado relacional normalizado antes de escribir endpoints, procedimientos almacenados, triggers transaccionales, Row-Level Security y búsqueda vectorial híbrida.',
      en: 'Normalized relational modeling prior to coding endpoints, stored procedures, transactional triggers, Row-Level Security, and hybrid vector similarity search.',
    },
    accentColor: '#38BDF8',
  },
  {
    id: 'ai_rag',
    title: {
      es: 'IA Aplicada, RAG Fundamentado & Automatización',
      en: 'Applied AI, Grounded RAG & Automation',
    },
    subtitle: {
      es: 'Google Gemini API · Embeddings · Qdrant · n8n · SQLite Vector',
      en: 'Google Gemini API · Embeddings · Qdrant · n8n · SQLite Vector',
    },
    pipelineFormula: {
      es: 'PDF/Docs → Embeddings Gemini → Filtro Payload Qdrant → Rol Inalterable',
      en: 'PDF/Docs → Gemini Embeddings → Qdrant Payload Filter → Immutable Role',
    },
    description: {
      es: 'Asistentes empresariales y educativos con System Prompt de rol inalterable, recuperación semántica filtrada por payload y memoria conversacional sin alucinaciones fuera de dominio.',
      en: 'Enterprise and educational assistants enforcing immutable System Prompts, payload-filtered semantic retrieval, and conversational memory without out-of-domain hallucinations.',
    },
    accentColor: '#14B8A6',
  },
  {
    id: 'devops_security',
    title: {
      es: 'Contenedores, Testing & Seguridad en Frontera',
      en: 'Containers, Testing & Boundary Security',
    },
    subtitle: {
      es: 'Docker Compose · JWT/RBAC · Criptografía · Bruno · Postman',
      en: 'Docker Compose · JWT/RBAC · Cryptography · Bruno · Postman',
    },
    pipelineFormula: {
      es: 'CORS + Rate-Limit → JWT/WebAuthn → E2EE / Bcrypt → Bruno & Vitest',
      en: 'CORS + Rate-Limit → JWT/WebAuthn → E2EE / Bcrypt → Bruno & Vitest',
    },
    description: {
      es: 'Entornos multi-servicio reproducibles con Docker Compose, autenticación stateless y Zero-Knowledge (Argon2id / XChaCha20 / AES-128) y colecciones HTTP versionadas en Git.',
      en: 'Reproducible multi-service Docker Compose stacks, stateless and Zero-Knowledge cryptography (Argon2id / XChaCha20 / AES-128), and Git-versioned HTTP contract suites.',
    },
    accentColor: '#F59E0B',
  },
];

export const TECH_SKILLS: TechSkillItem[] = [
  {
    id: 'nodejs',
    name: 'Node.js (v20–24 ESM)',
    domain: 'backend',
    status: 'consolidated',
    roleNote: {
      es: 'Runtime principal con ES Modules nativos, programación orientada a objetos, asincronía y servicios REST de alta cohesión.',
      en: 'Primary runtime using native ES Modules, object-oriented architecture, async workflows, and high-cohesion REST services.',
    },
    proofRepos: ['orion-link-backend', 'sibila-desk-backend', 'prisma-vault', 'ecosfera'],
  },
  {
    id: 'express',
    name: 'Express 5',
    domain: 'backend',
    status: 'consolidated',
    roleNote: {
      es: 'Enrutamiento modular por capas, middlewares de validación, control de tasa, OpenAPI/Swagger y manejo centralizado de errores.',
      en: 'Layered modular routing, validation middlewares, rate throttling, OpenAPI/Swagger docs, and centralized error handling.',
    },
    proofRepos: ['orion-link-backend', 'sibila-desk-backend', 'qtrail', 'lueurfle-backend'],
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    domain: 'backend',
    status: 'consolidated',
    roleNote: {
      es: 'Dominio transversal en backend ESM e interfaces web modulares OOP sin dependencias innecesarias.',
      en: 'Cross-stack mastery across ESM backends and zero-bloat object-oriented Vanilla web interfaces.',
    },
    proofRepos: ['orion-link-frontend', 'ecosfera', 'nexo-bot', 'lueurfle-frontend'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    domain: 'backend',
    status: 'exploring',
    roleNote: {
      es: 'Tipado estático estricto extremo a extremo aplicado en monorepos modernos (pnpm workspaces, Express 5 y React 19).',
      en: 'End-to-end strict static typing applied in modern monorepos (pnpm workspaces, Express 5, and React 19).',
    },
    proofRepos: ['prisma-vault', 'nightowl', 'devfolio'],
  },
  {
    id: 'python',
    name: 'Python',
    domain: 'backend',
    status: 'consolidated',
    roleNote: {
      es: 'Criptografía simétrica aplicada (Fernet AES-128 / SHA-256), motores de inferencia y aplicaciones estructuradas.',
      en: 'Applied symmetric cryptography (Fernet AES-128 / SHA-256), inference engines, and structured desktop/CLI tools.',
    },
    proofRepos: ['master-pass', 'motor-inferencia', 'inventario-tienda'],
  },
  {
    id: 'html-css',
    name: 'HTML5, CSS3 & Tailwind CSS',
    domain: 'backend',
    status: 'consolidated',
    roleNote: {
      es: 'Maquetación semántica accesible, sistemas de diseño bitema (Claro/Oscuro), Bootstrap SRI y Tailwind CSS v4.',
      en: 'Accessible semantic markup, dual-theme design token systems (Light/Dark), Bootstrap SRI, and Tailwind CSS v4.',
    },
    proofRepos: ['orion-link-frontend', 'lotusneo', 'prisma-vault', 'devfolio'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL 17 & PL/pgSQL',
    domain: 'data',
    status: 'consolidated',
    roleNote: {
      es: 'Modelado relacional normalizado, separación ddl/dml/dql, procedimientos almacenados, triggers y Row-Level Security (RLS).',
      en: 'Normalized relational schemas, strict ddl/dml/dql separation, stored procedures, triggers, and Row-Level Security (RLS).',
    },
    proofRepos: ['prisma-vault', 'tech-zone', 'postgresql-review', 'distribuidora-del-valle'],
  },
  {
    id: 'mysql',
    name: 'MySQL 8 InnoDB',
    domain: 'data',
    status: 'consolidated',
    roleNote: {
      es: 'Esquemas transaccionales de hasta 13 tablas con Connection Pools (mysql2/promise), triggers, KPIs analíticos y procedimientos SQL.',
      en: 'Transactional 13-table schemas using mysql2/promise Connection Pools, triggers, analytical KPIs, and stored procedures.',
    },
    proofRepos: ['orion-link-backend', 'sibila-desk-backend', 'minerva-backend', 'karenflix-backend'],
  },
  {
    id: 'qdrant',
    name: 'Qdrant Vector DB',
    domain: 'data',
    status: 'consolidated',
    roleNote: {
      es: 'Colecciones vectoriales Cosine (768 a 3072 dimensiones) con índices de payload para búsqueda semántica híbrida.',
      en: 'Cosine vector collections (768 to 3072 dimensions) with payload indexing for grounded hybrid semantic search.',
    },
    proofRepos: ['qtrail', 'sibila-desk-backend', 'lueurfle-n8n-rag', 'tessa'],
  },
  {
    id: 'redis-sqlite-mongo',
    name: 'Redis, MongoDB & node:sqlite',
    domain: 'data',
    status: 'consolidated',
    roleNote: {
      es: 'Caché de baja latencia y sesiones en Redis, historial conversacional en MongoDB y búsqueda vectorial local en SQLite nativo.',
      en: 'Low-latency caching and state in Redis, chat memory in MongoDB, and embedded vector storage in native SQLite.',
    },
    proofRepos: ['prisma-vault', 'tessa', 'ecosfera'],
  },
  {
    id: 'db-tooling',
    name: 'Prisma ORM, pgAdmin & Workbench',
    domain: 'data',
    status: 'consolidated',
    roleNote: {
      es: 'Migraciones tipadas con Prisma ORM y administración visual/analítica de esquemas en pgAdmin 4 y MySQL Workbench.',
      en: 'Type-safe schema workflows with Prisma ORM alongside visual administration and query profiling in pgAdmin 4 and MySQL Workbench.',
    },
    proofRepos: ['prisma-vault', 'tech-zone', 'orion-link-backend'],
  },
  {
    id: 'gemini-api',
    name: 'Google Gemini API (@google/genai)',
    domain: 'ai_rag',
    status: 'consolidated',
    roleNote: {
      es: 'Generación de embeddings (gemini-embedding-001 / embedding-2) e inferencia controlada con System Prompts de rol inalterable.',
      en: 'Vector embedding generation (gemini-embedding-001 / embedding-2) and controlled LLM inference with immutable System Prompts.',
    },
    proofRepos: ['qtrail', 'ecosfera', 'lueurfle-n8n-rag', 'nexo-bot'],
  },
  {
    id: 'n8n',
    name: 'n8n Workflow Automation',
    domain: 'ai_rag',
    status: 'consolidated',
    roleNote: {
      es: 'Orquestación visual versionada en JSON para ingesta de PDFs, agentes RAG empresariales y bots en Telegram / Google Sheets.',
      en: 'Versioned JSON workflow orchestration for PDF ingestion, enterprise RAG agents, and Telegram / Google Sheets automations.',
    },
    proofRepos: ['lueurfle-n8n-rag', 'tessa', 'sibila-desk-backend', 'proyecto-tutorbot'],
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering & Guardrails',
    domain: 'ai_rag',
    status: 'consolidated',
    roleNote: {
      es: 'Diseño estructurado de prompts, personalidad OCEAN, bloqueo de prompt-injection y compuertas de rechazo fuera de dominio.',
      en: 'Structured prompt design, OCEAN persona modeling, prompt-injection guardrails, and zero-hallucination domain gating.',
    },
    proofRepos: ['lueurfle-backend', 'tessa', 'ecosfera'],
  },
  {
    id: 'docker',
    name: 'Docker & Docker Compose',
    domain: 'devops_security',
    status: 'consolidated',
    roleNote: {
      es: 'Contenedores multi-etapa non-root y orquestación reproducible de APIs, MySQL, PostgreSQL, Redis, Qdrant y n8n.',
      en: 'Multi-stage non-root Dockerfiles and reproducible Compose stacks spanning APIs, MySQL, PostgreSQL, Redis, Qdrant, and n8n.',
    },
    proofRepos: ['orion-link-backend', 'prisma-vault', 'lueurfle-backend', 'node-express-core'],
  },
  {
    id: 'security-crypto',
    name: 'JWT, WebAuthn & Cryptography',
    domain: 'devops_security',
    status: 'consolidated',
    roleNote: {
      es: 'RBAC, cookies HttpOnly, Ed25519/HS256 JWT, bcrypt, Argon2id, XChaCha20-Poly1305, AES-128 Fernet, Helmet y Rate Limiting.',
      en: 'RBAC, HttpOnly cookies, Ed25519/HS256 JWT, bcrypt, Argon2id, XChaCha20-Poly1305, AES-128 Fernet, Helmet, and Rate Limiting.',
    },
    proofRepos: ['prisma-vault', 'orion-link-backend', 'master-pass', 'countries-express-rate-limit'],
  },
  {
    id: 'api-testing',
    name: 'Bruno, Postman, Insomnia & Vitest',
    domain: 'devops_security',
    status: 'consolidated',
    roleNote: {
      es: 'Colecciones HTTP versionadas en repositorio (bruno/), validación de contratos REST y suites unitarias/integración automatizadas.',
      en: 'In-repo versioned HTTP collections (bruno/), REST contract verification, and automated unit/integration test suites.',
    },
    proofRepos: ['orion-link-backend', 'minerva-backend', 'lueurfle-backend', 'prisma-vault'],
  },
  {
    id: 'git-cpp',
    name: 'Git, GitHub & C++',
    domain: 'devops_security',
    status: 'exploring',
    roleNote: {
      es: 'Flujo disciplinado Gitflow con ramas, PRs y commits atómicos; exploración continua de C++ para sondas de red de bajo nivel.',
      en: 'Disciplined Gitflow branching, PR reviews, and atomic commits; ongoing exploration of C++ for low-level network probes.',
    },
    proofRepos: ['Anderson-Oloroso', 'nightowl', 'devfolio'],
  },
];
