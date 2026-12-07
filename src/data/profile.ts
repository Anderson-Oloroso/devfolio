import type { ProfileData } from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  fullName: 'Henrik Anderson Oloroso García',
  firstName: 'Henrik Anderson',
  lastName: 'Oloroso García',
  handle: 'Anderson-Oloroso',
  studioBrand: 'Lotus Neo',
  studioUrl: 'https://lotusneo.dev',
  role: {
    es: 'Técnico en Desarrollo de Software · Backend, Datos & Ciberseguridad',
    en: 'Software Development Technician · Backend, Data & Cybersecurity',
  },
  headline: {
    es: 'Arquitecturas backend por capas, datos SQL-First & vectoriales, e IA fundamentada que no improvisa.',
    en: 'Layered backend architectures, SQL-First & vector data, and grounded AI systems that never improvise.',
  },
  summary: {
    es: 'Construyo APIs REST modulares en Node.js y Express 5, bases de datos relacionales normalizadas (PostgreSQL / MySQL), entornos reproducibles con Docker Compose y asistentes RAG conectados a Qdrant, Google Gemini y n8n con seguridad en la frontera.',
    en: 'I build modular REST APIs in Node.js and Express 5, normalized relational databases (PostgreSQL / MySQL), reproducible Docker Compose environments, and grounded RAG assistants powered by Qdrant, Google Gemini, and n8n with strict boundary security.',
  },
  about: {
    es: 'Profesional curioso, resiliente y apasionado por la tecnología radicado en Ciudad de Guatemala, que asume los cambios como oportunidades de crecimiento y destaca por el cumplimiento de sus compromisos. Me especializo en arquitecturas desacopladas (routes → controllers → services → repositories), modelado relacional Data-First, recuperación semántica híbrida en Qdrant y automatización con n8n bajo pruebas reproducibles.',
    en: 'Curious, resilient software professional based in Guatemala City who embraces change as an opportunity for growth and stands out for honoring commitments. I specialize in decoupled layered architectures (routes → controllers → services → repositories), Data-First relational modeling, hybrid semantic vector retrieval in Qdrant, and n8n automation backed by reproducible testing.',
  },
  philosophy: {
    es: 'Proyección profesional enfocada en aportar valor inmediato en equipos de ingeniería, aprender de especialistas experimentados y consolidar una carrera a largo plazo hacia la ciberseguridad y el software escalable.',
    en: 'Long-term engineering trajectory focused on delivering immediate value within technical teams, learning alongside experienced engineers, and advancing toward cybersecurity and scalable software systems.',
  },
  location: {
    es: 'Ciudad de Guatemala, Guatemala',
    en: 'Guatemala City, Guatemala',
  },
  locationDetail: {
    es: 'Zona 6, Ciudad de Guatemala, Guatemala',
    en: 'Zone 6, Guatemala City, Guatemala',
  },
  timezone: 'America/Guatemala',
  languages: {
    spanish: {
      es: 'Español · Nativo',
      en: 'Spanish · Native',
    },
    english: {
      es: 'Inglés · C1 (Fluidez Técnica y Profesional)',
      en: 'English · C1 (Technical & Professional Fluency)',
    },
    englishLevel: 'C1',
  },
  contact: {
    email: 'o.and871@gmail.com',
    studioEmail: 'anderson.oloroso@lotusneo.dev',
    phone: '(+502) 5317-2551',
    githubUrl: 'https://github.com/Anderson-Oloroso',
    linkedinUrl: 'https://linkedin.com/in/Anderson-oloroso',
    cvUrl: './assets/cv/CV_Personalizado_Henrik_Anderson_Oloroso.pdf',
  },
  portraitUrl: './assets/profile/hnk.jpeg',
  githubBaseline: {
    totalPublicRepos: 59,
    ownPublicRepos: 45,
    forkPublicRepos: 14,
    accountCreatedYear: 2024,
  },
};
