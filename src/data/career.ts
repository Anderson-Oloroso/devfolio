import type {
  BilingualText,
  EducationItem,
  EndorsementItem,
  ExperienceItem,
} from '../types/portfolio';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'softplus-oms',
    organization: 'SoftPlus',
    role: {
      es: 'Desarrollador Backend — OMS (Sistema de Gestión de Órdenes)',
      en: 'Backend Developer — OMS (Order Management System)',
    },
    period: {
      es: '2026 — En desarrollo',
      en: '2026 — In progress',
    },
    status: 'active',
    badge: {
      es: 'Activo · Tiempo Real & Docker',
      en: 'Active · Real-Time & Docker',
    },
    summary: {
      es: 'Implementación a la medida de Backend y API para gestión de órdenes (OMS), partiendo de la normalización relacional de la base de datos y validaciones estrictas en cada servicio.',
      en: 'Custom Backend and API implementation for an Order Management System (OMS), grounded in relational database normalization and strict per-service boundary validations.',
    },
    highlights: [
      {
        es: 'Normalización de base de datos relacional y arquitectura basada en modelos con validaciones y manejo centralizado de errores.',
        en: 'Relational database normalization and model-driven architecture with strict input validation and centralized error handling.',
      },
      {
        es: 'Integración de caché en memoria con Redis y comunicación bidireccional en tiempo real mediante WebSockets.',
        en: 'In-memory state caching with Redis and real-time bidirectional communication powered by WebSockets.',
      },
      {
        es: 'Configuración reproducible del entorno de trabajo, despliegue con Docker y documentación de pruebas a la medida de cada API.',
        en: 'Reproducible workspace configuration, Dockerized deployment, and tailored testing documentation for every API service.',
      },
    ],
    architectureLayers: [
      {
        es: 'Validación de Frontera & Middleware de Errores',
        en: 'Boundary Validation & Error Middleware',
      },
      {
        es: 'Modelos y Servicios de Dominio OMS',
        en: 'OMS Domain Models & Services',
      },
      {
        es: 'Caché Redis + WebSockets en Tiempo Real',
        en: 'Redis Cache + Realtime WebSockets',
      },
      {
        es: 'SQL Normalizado + Despliegue Docker',
        en: 'Normalized SQL + Docker Stack',
      },
    ],
    technologies: [
      { es: 'Node.js', en: 'Node.js' },
      { es: 'Redis', en: 'Redis' },
      { es: 'WebSockets', en: 'WebSockets' },
      { es: 'SQL', en: 'SQL' },
      { es: 'Docker', en: 'Docker' },
      { es: 'Pruebas de API', en: 'API Testing' },
    ],
  },
  {
    id: 'campuslands-alba',
    organization: 'Campuslands GT',
    role: {
      es: 'Desarrollador Backend & Scrum Máster — Plataforma ALBA',
      en: 'Backend Developer & Scrum Master — ALBA Platform',
    },
    period: {
      es: '2026 — En desarrollo',
      en: '2026 — In progress',
    },
    status: 'active',
    badge: {
      es: 'Activo · Salud & Liderazgo Ágil',
      en: 'Active · HealthTech & Agile Lead',
    },
    summary: {
      es: 'Desarrollo backend y coordinación ágil Scrum de ALBA, plataforma de salud y adherencia farmacológica diseñada para adultos mayores, cuidadores y personal médico.',
      en: 'Backend engineering and Scrum Master leadership for ALBA, a healthcare and medication adherence platform serving older adults, caregivers, and medical professionals.',
    },
    highlights: [
      {
        es: 'Servicios backend sobre Firebase con sincronización en tiempo real para recordatorios dinámicos de medicación y alertas de detección de caídas.',
        en: 'Firebase-backed real-time services powering dynamic medication reminders and fall-detection alerts.',
      },
      {
        es: 'Sistema seguro de vinculación multi-rol (adulto mayor, cuidador y personal clínico) mediante códigos QR.',
        en: 'Secure multi-role pairing flow connecting older adults, caregivers, and clinical staff via QR authentication codes.',
      },
      {
        es: 'Facilitación de sprints, seguimiento de entregables y coordinación técnica del equipo bajo metodología Scrum.',
        en: 'Sprint facilitation, deliverable tracking, and cross-functional engineering alignment under Scrum.',
      },
    ],
    architectureLayers: [
      {
        es: 'Vinculación Multi-Rol Segura por QR',
        en: 'QR Multi-Role Pairing Guard',
      },
      {
        es: 'Motor de Recordatorios y Alerta de Caídas',
        en: 'Medication & Fall Alert Engine',
      },
      {
        es: 'Servicios Firebase en Tiempo Real',
        en: 'Firebase Realtime Services',
      },
      {
        es: 'Gobernanza Ágil de Sprints Scrum',
        en: 'Agile Scrum Sprint Governance',
      },
    ],
    technologies: [
      { es: 'Node.js', en: 'Node.js' },
      { es: 'Firebase', en: 'Firebase' },
      { es: 'Autenticación QR por Rol', en: 'QR Role Auth' },
      { es: 'Scrum', en: 'Scrum' },
    ],
  },
  {
    id: 'mindef-informatica',
    organization: 'Ministerio de la Defensa Nacional',
    role: {
      es: 'Asistente de Informática (Práctica Supervisada)',
      en: 'IT Systems Assistant (Supervised Practicum)',
    },
    period: {
      es: 'Septiembre 2025 — Octubre 2025',
      en: 'September 2025 — October 2025',
    },
    status: 'completed',
    badge: {
      es: 'Completado · Infraestructura & Control',
      en: 'Completed · Infrastructure & Audit',
    },
    summary: {
      es: 'Soporte técnico integral, diagnóstico de sistemas y gestión estructurada de registros digitales en el Departamento de Bienes Inmuebles.',
      en: 'Comprehensive technical support, hardware/software diagnostics, and structured digital records management in the Real Estate Department.',
    },
    highlights: [
      {
        es: 'Mantenimiento preventivo y correctivo, así como diagnóstico técnico de equipos de cómputo y programas institucionales.',
        en: 'Preventive and corrective hardware maintenance alongside systematic diagnostics across institutional workstations and software.',
      },
      {
        es: 'Organización y gestión de registros digitales e inventarios del área para optimizar la trazabilidad y el control interno.',
        en: 'Structured management of digital registries and departmental inventories to strengthen internal auditability and operational control.',
      },
    ],
    architectureLayers: [
      {
        es: 'Diagnóstico de Equipos y Software',
        en: 'Hardware & Software Diagnostics',
      },
      {
        es: 'Mantenimiento Preventivo y Correctivo',
        en: 'Preventive & Corrective Maintenance',
      },
      {
        es: 'Normalización de Registros Digitales',
        en: 'Digital Registry Normalization',
      },
      {
        es: 'Control Interno de Inventarios',
        en: 'Internal Inventory Control',
      },
    ],
    technologies: [
      { es: 'Soporte Técnico IT', en: 'IT Technical Support' },
      { es: 'Diagnóstico de Sistemas', en: 'Systems Diagnostics' },
      { es: 'Inventarios Digitales', en: 'Digital Inventories' },
      { es: 'Redes', en: 'Networks' },
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'campuslands-software',
    institution: 'Campuslands',
    degree: {
      es: 'Técnico en Desarrollo de Software',
      en: 'Software Development Technician',
    },
    period: {
      es: '2026 — Presente',
      en: '2026 — Present',
    },
    status: 'active',
    hoursBreakdown: {
      es: '2,100 horas intensivas: Programación (1,600 h) · Inglés Técnico (300 h) · Habilidades Adaptativas (200 h)',
      en: '2,100 intensive hours: Programming (1,600 h) · Technical English (300 h) · Adaptive Skills (200 h)',
    },
    summary: {
      es: 'Formación intensiva de alto rendimiento en lógica de programación, programación orientada a objetos y construcción de aplicaciones web y de consola conectadas a bases de datos relacionales, control de versiones y contenedores.',
      en: 'High-intensity engineering program covering programming logic, object-oriented architecture, and web/console software integrated with relational databases, Git version control, and Docker containers.',
    },
    focusAreas: [
      {
        es: 'APIs RESTful con Node.js y Express',
        en: 'RESTful APIs with Node.js & Express',
      },
      {
        es: 'Modelado SQL en PostgreSQL y MySQL',
        en: 'SQL Modeling in PostgreSQL & MySQL',
      },
      {
        es: 'Contenedores Docker y flujo Gitflow',
        en: 'Docker Containers & Gitflow',
      },
      {
        es: 'IA Aplicada, RAG y Automatización n8n',
        en: 'Applied AI, RAG & n8n Automation',
      },
    ],
  },
  {
    id: 'villa-de-los-ninos',
    institution: 'Villa de los Niños – Hermanas de María',
    degree: {
      es: 'Bachillerato en Computación',
      en: 'High School Diploma in Computer Science',
    },
    period: {
      es: '2024 — 2025',
      en: '2024 — 2025',
    },
    status: 'completed',
    summary: {
      es: 'Bases formales en lógica algorítmica, mantenimiento de sistemas informáticos y fundamentos de redes de computadoras.',
      en: 'Formal foundation in algorithmic logic, computer systems maintenance, and networking fundamentals.',
    },
    focusAreas: [
      {
        es: 'Fundamentos de lógica de programación',
        en: 'Programming logic fundamentals',
      },
      {
        es: 'Mantenimiento de sistemas informáticos',
        en: 'Computer systems maintenance',
      },
      {
        es: 'Fundamentos de redes',
        en: 'Computer networking fundamentals',
      },
    ],
  },
];

export const ADAPTIVE_SKILLS: BilingualText[] = [
  {
    es: 'Resolución de problemas complejos y pensamiento analítico estructurado.',
    en: 'Complex problem solving and structured analytical thinking.',
  },
  {
    es: 'Trabajo colaborativo y comunicación efectiva en equipos técnicos.',
    en: 'Collaborative teamwork and clear communication across technical teams.',
  },
  {
    es: 'Adaptabilidad rápida a nuevas tecnologías, frameworks y entornos operativos.',
    en: 'Rapid adaptability to new technologies, frameworks, and operating environments.',
  },
  {
    es: 'Gestión eficiente del tiempo y cumplimiento riguroso de compromisos.',
    en: 'Disciplined time management and reliable fulfillment of commitments.',
  },
];

export const ENDORSEMENTS_DATA: EndorsementItem[] = [
  {
    id: 'ref-ramirez',
    name: 'PEM. José Rodrigo Ramírez',
    title: {
      es: 'Docente de Bachiller en Computación',
      en: 'Computer Science High School Faculty',
    },
    relationship: {
      es: 'Referencia académica verificada en CV oficial',
      en: 'Academic reference verified in official CV',
    },
  },
  {
    id: 'ref-boc',
    name: 'M.Sc. Francisco Antonio Boc',
    title: {
      es: 'Docente de Química · Magíster en Ciencias',
      en: 'Chemistry Faculty · Master of Science',
    },
    relationship: {
      es: 'Referencia académica verificada en CV oficial',
      en: 'Academic reference verified in official CV',
    },
  },
  {
    id: 'ref-ixen',
    name: 'Brandon Estiben Ixén',
    title: {
      es: 'Técnico en Desarrollo de Software',
      en: 'Software Development Technician',
    },
    relationship: {
      es: 'Par técnico y colaborador en ecosistemas multi-repositorio (Sibila Desk / KarenFlix)',
      en: 'Engineering peer & collaborator on multi-repository systems (Sibila Desk / KarenFlix)',
    },
  },
];
