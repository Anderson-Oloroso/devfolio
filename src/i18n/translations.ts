import type { Language, ProjectCategory } from '../types/portfolio';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    primaryNavigation: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    toggleThemeDark: string;
    toggleThemeLight: string;
    openCommandPalette: string;
    closeModal: string;
  };
  nav: {
    home: string;
    architecture: string;
    projects: string;
    career: string;
    life: string;
    contact: string;
    downloadCv: string;
    commandHint: string;
  };
  hero: {
    locationTag: string;
    bilingualTag: string;
    exploreWork: string;
    downloadCv: string;
    openCommand: string;
    telemetryTitle: string;
    publicReposLabel: string;
    ownReposLabel: string;
    intensiveHoursLabel: string;
    englishLevelLabel: string;
    localTimeLabel: string;
    interactiveHint: string;
    portraitAlt: string;
    studioCredit: string;
  };
  architecture: {
    heading: string;
    intro: string;
    pipelineLabel: string;
    activeLayerHint: string;
    consolidatedBadge: string;
    exploringBadge: string;
    proofReposLabel: string;
    filterProjectsCta: string;
  };
  projects: {
    heading: string;
    intro: string;
    syncLiveBadge: string;
    syncSnapshotBadge: string;
    lastPushLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    emptyStateTitle: string;
    emptyStateReset: string;
    featuredTag: string;
    inspectArchitecture: string;
    viewRepository: string;
    openLiveDemo: string;
    viewAllOnGithub: string;
    categories: Record<ProjectCategory, string>;
    modal: {
      architectureHeading: string;
      topologyHeading: string;
      highlightsHeading: string;
      diagramHeading: string;
      sisterReposHeading: string;
      liveEndpointsHeading: string;
      stackHeading: string;
      specNotice: string;
      openGithub: string;
      close: string;
    };
  };
  career: {
    heading: string;
    intro: string;
    experienceTab: string;
    educationTab: string;
    isometricHeading: string;
    isometricHint: string;
    adaptiveHeading: string;
    layersLabel: string;
    cvCalloutTitle: string;
    cvCalloutBody: string;
    cvCalloutAction: string;
  };
  life: {
    heading: string;
    intro: string;
    inspectStory: string;
    prevPhoto: string;
    nextPhoto: string;
    photoCounter: string;
  };
  contact: {
    heading: string;
    intro: string;
    primaryEmailLabel: string;
    studioEmailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    formTitle: string;
    requiredHint: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    honeypotLabel: string;
    submitButton: string;
    submittingButton: string;
    sendAnotherButton: string;
    successTitle: string;
    successBody: string;
    errorBannerTitle: string;
    errors: {
      email_required: string;
      email_invalid: string;
      email_too_long: string;
      subject_too_short: string;
      subject_too_long: string;
      subject_invalid: string;
      message_too_short: string;
      message_too_long: string;
      spam_detected: string;
      rate_limited: string;
      payload_too_large: string;
      method_not_allowed: string;
      mailer_not_configured: string;
      delivery_failed: string;
      invalid_json: string;
      network_error: string;
    };
    githubCardLabel: string;
    linkedinCardLabel: string;
    lotusNeoCardLabel: string;
    cvCardLabel: string;
    cvCardAction: string;
    locationLabel: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    groupNavigation: string;
    groupPreferences: string;
    groupActions: string;
    switchToSpanish: string;
    switchToEnglish: string;
    switchToLight: string;
    switchToDark: string;
    copyDirectEmail: string;
    downloadResume: string;
    openGithubProfile: string;
    openLinkedinProfile: string;
    escHint: string;
  };
  footer: {
    craftedBy: string;
    rights: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  es: {
    meta: {
      title: 'Henrik Anderson Oloroso García · DevFolio — Backend, Datos & Ciberseguridad',
      description:
        'Portafolio personal e ingeniería de software de Henrik Anderson Oloroso García (Anderson-Oloroso): Node.js, Express 5, PostgreSQL, MySQL, Qdrant, Docker, RAG con Gemini/n8n y Ciberseguridad.',
    },
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      primaryNavigation: 'Navegación principal',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      switchLanguage: 'Cambiar idioma entre Español e Inglés',
      toggleThemeDark: 'Activar tema oscuro Obsidian Atelier',
      toggleThemeLight: 'Activar tema claro Daylight Blueprint',
      openCommandPalette: 'Abrir paleta de comandos rápidos (Ctrl+K)',
      closeModal: 'Cerrar ventana de detalle',
    },
    nav: {
      home: 'Inicio',
      architecture: 'Arquitectura',
      projects: 'Proyectos',
      career: 'Trayectoria',
      life: 'Más Allá del Código',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
      commandHint: 'Comandos',
    },
    hero: {
      locationTag: 'Ciudad de Guatemala · UTC-6',
      bilingualTag: 'ES Nativo · EN C1',
      exploreWork: 'Explorar Proyectos Reales',
      downloadCv: 'Descargar CV (PDF)',
      openCommand: 'Paleta Rápida',
      telemetryTitle: 'Telemetría Verificada en GitHub',
      publicReposLabel: 'Repositorios Públicos',
      ownReposLabel: 'Desarrollos Propios',
      intensiveHoursLabel: 'Horas Intensivas (Campuslands)',
      englishLevelLabel: 'Inglés Técnico',
      localTimeLabel: 'Hora Local GT',
      interactiveHint: 'Topología vectorial interactiva · mueve el cursor sobre los nodos de datos',
      portraitAlt: 'Retrato profesional de Henrik Anderson Oloroso García',
      studioCredit: 'Laboratorio Personal',
    },
    architecture: {
      heading: 'Metodología de Ingeniería y Ecosistema Técnico',
      intro:
        'Cada sistema parte de requisitos y modelos de datos normalizados antes de exponer un solo endpoint. Selecciona una capa arquitectónica para inspeccionar su flujo y las herramientas reales que utilizo.',
      pipelineLabel: 'Flujo de Ejecución',
      activeLayerHint: 'Haz clic en una tecnología o repositorio de prueba para filtrar proyectos',
      consolidatedBadge: 'Consolidado',
      exploringBadge: 'En Exploración Activa',
      proofReposLabel: 'Evidencia en GitHub:',
      filterProjectsCta: 'Ver proyectos de esta área',
    },
    projects: {
      heading: 'Proyectos Relevantes y Sincronización con GitHub',
      intro:
        'Selección verificada de mis desarrollos más recientes y representativos en GitHub: bóvedas criptográficas Zero-Knowledge, CRMs empresariales OOP, motores RAG híbridos y arquitecturas SQL-First.',
      syncLiveBadge: 'Sincronizado en vivo con GitHub API',
      syncSnapshotBadge: 'Snapshot verificado de GitHub',
      lastPushLabel: 'Último push detectado',
      searchPlaceholder: 'Buscar por proyecto, tecnología o patrón (ej. Express 5, Qdrant, MySQL, E2EE)...',
      clearSearch: 'Limpiar',
      emptyStateTitle: 'No hay proyectos que coincidan con ese filtro exacto.',
      emptyStateReset: 'Restablecer filtros',
      featuredTag: 'Insignia',
      inspectArchitecture: 'Inspeccionar Arquitectura',
      viewRepository: 'Repositorio',
      openLiveDemo: 'Demo en Vivo',
      viewAllOnGithub: 'Explorar los 58 repositorios públicos en GitHub',
      categories: {
        all: 'Todos (14)',
        fullstack: 'Fullstack & Ecosistemas',
        backend: 'Backend & APIs OOP',
        databases: 'SQL-First & Vectorial',
        ai_rag: 'IA Aplicada & RAG',
        security: 'Ciberseguridad & Cripto',
      },
      modal: {
        architectureHeading: 'Arquitectura Interna del Sistema',
        topologyHeading: 'Topología de Capas',
        highlightsHeading: 'Decisiones Técnicas Verificadas',
        diagramHeading: 'Diagrama Técnico del Repositorio',
        sisterReposHeading: 'Repositorios Hermanos del Ecosistema',
        liveEndpointsHeading: 'Despliegues y Documentación Activa',
        stackHeading: 'Stack Tecnológico Real',
        specNotice:
          'Nota de veracidad: Este repositorio se encuentra actualmente en fase de especificación arquitectónica y backlog técnico detallado (Spec-First) previo a la implementación de código.',
        openGithub: 'Abrir Repositorio en GitHub',
        close: 'Cerrar',
      },
    },
    career: {
      heading: 'Experiencia en Ingeniería y Formación Intensiva',
      intro:
        'Trayectoria enfocada en desarrollo backend en tiempo real, normalización de datos, liderazgo ágil Scrum y 2,100 horas de formación intensiva en ingeniería de software.',
      experienceTab: 'Experiencia Laboral (2)',
      educationTab: 'Formación Académica (2)',
      isometricHeading: 'Inspector Isométrico de Capas',
      isometricHint: 'Selecciona un rol activo para inspeccionar su pila arquitectónica en vivo',
      adaptiveHeading: 'Habilidades Adaptativas',
      layersLabel: 'Capas de Responsabilidad',
      cvCalloutTitle: 'Currículum Vitae Oficial',
      cvCalloutBody:
        'Descarga el documento PDF actualizado con el resumen ejecutivo de mi trayectoria técnica y formación.',
      cvCalloutAction: 'Descargar PDF Oficial',
    },
    life: {
      heading: 'Disciplina, Estrategia y Vida Fuera del Código',
      intro:
        'El software sostenible nace de una mente despejada. Estos ocho pilares sostienen mi constancia diaria, mi trabajo en equipo y mi claridad al diseñar sistemas complejos.',
      inspectStory: 'Ver historia',
      prevPhoto: 'Anterior',
      nextPhoto: 'Siguiente',
      photoCounter: 'Fotografía',
    },
    contact: {
      heading: 'Construyamos Software Sólido y Verificable',
      intro:
        'Disponible para integrarme a equipos de ingeniería en roles de Backend, Bases de Datos, DevOps o Ciberseguridad. Escríbeme directamente desde este formulario.',
      primaryEmailLabel: 'Correo Personal Directo',
      studioEmailLabel: 'Correo Laboratorio Lotus Neo',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado al portapapeles',
      sendEmail: 'Enviar correo',
      formTitle: 'Envíame un mensaje directo',
      requiredHint: '* Campos obligatorios',
      emailLabel: 'Tu correo electrónico *',
      emailPlaceholder: 'nombre@empresa.com',
      subjectLabel: 'Asunto *',
      subjectPlaceholder: 'Ej. Vacante Backend Node.js / Colaboración técnica',
      messageLabel: 'Mensaje *',
      messagePlaceholder: 'Cuéntame sobre el proyecto, vacante o consulta técnica (mínimo 15 caracteres)...',
      honeypotLabel: 'Sitio web de la empresa (dejar vacío)',
      submitButton: 'Enviar mensaje',
      submittingButton: 'Enviando mensaje...',
      sendAnotherButton: 'Enviar otro mensaje',
      successTitle: 'Mensaje enviado correctamente',
      successBody:
        'Tu consulta fue validada y enviada a mi bandeja de entrada. Responderé directamente a tu correo lo antes posible.',
      errorBannerTitle: 'No se pudo completar el envío',
      errors: {
        email_required: 'Ingresa tu correo electrónico.',
        email_invalid: 'Ingresa un formato de correo válido (ej. nombre@dominio.com).',
        email_too_long: 'El correo no puede superar los 160 caracteres.',
        subject_too_short: 'El asunto debe tener al menos 4 caracteres.',
        subject_too_long: 'El asunto no puede superar los 120 caracteres.',
        subject_invalid: 'El asunto contiene caracteres no permitidos.',
        message_too_short: 'El mensaje debe tener al menos 15 caracteres para darte contexto claro.',
        message_too_long: 'El mensaje no puede superar los 2,000 caracteres.',
        spam_detected: 'El envío fue bloqueado por la verificación automática anti-spam.',
        rate_limited: 'Demasiados intentos recientes desde tu conexión. Espera unos minutos e intenta de nuevo.',
        payload_too_large: 'La solicitud excede el tamaño máximo permitido.',
        method_not_allowed: 'Método HTTP no permitido en este endpoint.',
        mailer_not_configured:
          'El servidor Netlify recibió tu validación, pero aún falta configurar la variable secreta RESEND_API_KEY o BREVO_API_KEY en Netlify.',
        delivery_failed: 'El proveedor de correo rechazó el envío temporalmente. Intenta de nuevo en unos momentos.',
        invalid_json: 'Formato de datos inválido.',
        network_error: 'No se pudo conectar con la función serverless de Netlify. Verifica tu conexión e inténtalo de nuevo.',
      },
      githubCardLabel: 'Perfil y Código Fuente',
      linkedinCardLabel: 'Red Profesional',
      lotusNeoCardLabel: 'Laboratorio de Ingeniería',
      cvCardLabel: 'Documento Oficial',
      cvCardAction: 'Descargar CV en PDF',
      locationLabel: 'Base Operativa',
    },
    commandPalette: {
      placeholder: 'Escribe una sección, acción o idioma...',
      empty: 'No se encontraron comandos para esa búsqueda.',
      groupNavigation: 'Ir a Sección',
      groupPreferences: 'Idioma y Apariencia',
      groupActions: 'Acciones Directas',
      switchToSpanish: 'Cambiar idioma a Español (Activo)',
      switchToEnglish: 'Cambiar idioma a Inglés (English)',
      switchToLight: 'Cambiar a tema claro (Daylight Blueprint)',
      switchToDark: 'Cambiar a tema oscuro (Obsidian Atelier)',
      copyDirectEmail: 'Copiar correo o.and871@gmail.com',
      downloadResume: 'Descargar CV en formato PDF',
      openGithubProfile: 'Abrir perfil GitHub (@Anderson-Oloroso)',
      openLinkedinProfile: 'Abrir perfil LinkedIn (/in/Anderson-oloroso)',
      escHint: 'ESC para cerrar',
    },
    footer: {
      craftedBy: 'Diseñado y desarrollado desde cero por Henrik Anderson Oloroso García',
      rights: '© 2026 Anderson-Oloroso · Ciudad de Guatemala, Guatemala',
      backToTop: 'Volver arriba',
    },
  },
  en: {
    meta: {
      title: 'Henrik Anderson Oloroso García · DevFolio — Backend, Data & Cybersecurity',
      description:
        'Personal engineering portfolio of Henrik Anderson Oloroso García (Anderson-Oloroso): Node.js, Express 5, PostgreSQL, MySQL, Qdrant, Docker, grounded Gemini/n8n RAG, and Cybersecurity.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNavigation: 'Primary navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language between Spanish and English',
      toggleThemeDark: 'Activate Obsidian Atelier dark theme',
      toggleThemeLight: 'Activate Daylight Blueprint light theme',
      openCommandPalette: 'Open quick command palette (Ctrl+K)',
      closeModal: 'Close detail dialog',
    },
    nav: {
      home: 'Home',
      architecture: 'Architecture',
      projects: 'Projects',
      career: 'Career',
      life: 'Beyond Code',
      contact: 'Contact',
      downloadCv: 'Download CV',
      commandHint: 'Commands',
    },
    hero: {
      locationTag: 'Guatemala City · UTC-6',
      bilingualTag: 'Native ES · C1 EN',
      exploreWork: 'Explore Verified Projects',
      downloadCv: 'Download CV (PDF)',
      openCommand: 'Quick Palette',
      telemetryTitle: 'Verified GitHub Telemetry',
      publicReposLabel: 'Public Repositories',
      ownReposLabel: 'Original Builds',
      intensiveHoursLabel: 'Intensive Hours (Campuslands)',
      englishLevelLabel: 'Technical English',
      localTimeLabel: 'Local Time GT',
      interactiveHint: 'Interactive vector topology · move pointer across live data nodes',
      portraitAlt: 'Professional portrait of Henrik Anderson Oloroso García',
      studioCredit: 'Engineering Lab',
    },
    architecture: {
      heading: 'Engineering Methodology & Technical Ecosystem',
      intro:
        'Every system begins with formal requirements and normalized data schemas before exposing a single endpoint. Select an architectural layer to inspect its pipeline and proven tooling.',
      pipelineLabel: 'Execution Pipeline',
      activeLayerHint: 'Click any technology or proof repository to filter matching projects',
      consolidatedBadge: 'Consolidated',
      exploringBadge: 'Actively Exploring',
      proofReposLabel: 'GitHub Proof:',
      filterProjectsCta: 'Filter projects in this domain',
    },
    projects: {
      heading: 'Flagship Projects & Live GitHub Synchronization',
      intro:
        'Verified curation of my most recent and impactful GitHub builds: Zero-Knowledge cryptographic vaults, OOP enterprise CRMs, hybrid RAG engines, and SQL-First relational systems.',
      syncLiveBadge: 'Live-synced with GitHub API',
      syncSnapshotBadge: 'Verified GitHub Snapshot',
      lastPushLabel: 'Latest detected push',
      searchPlaceholder: 'Search by project, technology, or pattern (e.g. Express 5, Qdrant, MySQL, E2EE)...',
      clearSearch: 'Clear',
      emptyStateTitle: 'No verified projects match that exact filter.',
      emptyStateReset: 'Reset filters',
      featuredTag: 'Flagship',
      inspectArchitecture: 'Inspect Architecture',
      viewRepository: 'Repository',
      openLiveDemo: 'Live Demo',
      viewAllOnGithub: 'Explore all 58 public repositories on GitHub',
      categories: {
        all: 'All (14)',
        fullstack: 'Fullstack & Ecosystems',
        backend: 'Backend & OOP APIs',
        databases: 'SQL-First & Vector',
        ai_rag: 'Applied AI & RAG',
        security: 'Cybersecurity & Crypto',
      },
      modal: {
        architectureHeading: 'Internal System Architecture',
        topologyHeading: 'Layer Topology',
        highlightsHeading: 'Verified Engineering Decisions',
        diagramHeading: 'Repository Technical Diagram',
        sisterReposHeading: 'Ecosystem Sister Repositories',
        liveEndpointsHeading: 'Active Deployments & API Docs',
        stackHeading: 'Verified Technology Stack',
        specNotice:
          'Veracity note: This repository is currently in the formal architectural specification and technical backlog phase (Spec-First) prior to application code implementation.',
        openGithub: 'Open Repository on GitHub',
        close: 'Close',
      },
    },
    career: {
      heading: 'Software Engineering Experience & Intensive Training',
      intro:
        'Career focused on real-time backend engineering, relational data normalization, agile Scrum leadership, and 2,100 hours of intensive software engineering training.',
      experienceTab: 'Work Experience (2)',
      educationTab: 'Academic Training (2)',
      isometricHeading: 'Isometric Layer Inspector',
      isometricHint: 'Select an active role to inspect its live architectural stack',
      adaptiveHeading: 'Adaptive Capabilities',
      layersLabel: 'Responsibility Layers',
      cvCalloutTitle: 'Official Curriculum Vitae',
      cvCalloutBody:
        'Download the updated PDF resume featuring the executive summary of my technical background and training.',
      cvCalloutAction: 'Download Official PDF',
    },
    life: {
      heading: 'Discipline, Strategy & Life Outside Code',
      intro:
        'Sustainable software starts with a clear mind. These eight pillars anchor my daily consistency, squad teamwork, and architectural clarity when tackling complex problems.',
      inspectStory: 'Read story',
      prevPhoto: 'Previous',
      nextPhoto: 'Next',
      photoCounter: 'Photo',
    },
    contact: {
      heading: 'Let’s Engineer Reliable, Verifiable Software',
      intro:
        'Open to joining engineering teams in Backend, Data Engineering, DevOps, or Cybersecurity roles. Send me a direct message using the form below.',
      primaryEmailLabel: 'Direct Personal Email',
      studioEmailLabel: 'Lotus Neo Lab Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied to clipboard',
      sendEmail: 'Send email',
      formTitle: 'Send a direct message',
      requiredHint: '* Required fields',
      emailLabel: 'Your email address *',
      emailPlaceholder: 'name@company.com',
      subjectLabel: 'Subject *',
      subjectPlaceholder: 'e.g. Node.js Backend Role / Architecture Collaboration',
      messageLabel: 'Message *',
      messagePlaceholder: 'Share details about your team, role, or technical inquiry (min. 15 characters)...',
      honeypotLabel: 'Company website (leave blank)',
      submitButton: 'Send message',
      submittingButton: 'Sending message...',
      sendAnotherButton: 'Send another message',
      successTitle: 'Message delivered successfully',
      successBody:
        'Your inquiry passed validation and has been dispatched to my inbox. I will reply directly to your email soon.',
      errorBannerTitle: 'Unable to send message',
      errors: {
        email_required: 'Please enter your email address.',
        email_invalid: 'Please provide a valid email address (e.g. name@domain.com).',
        email_too_long: 'Email address cannot exceed 160 characters.',
        subject_too_short: 'Subject must be at least 4 characters long.',
        subject_too_long: 'Subject cannot exceed 120 characters.',
        subject_invalid: 'Subject contains unsupported line-break characters.',
        message_too_short: 'Message must contain at least 15 characters for clarity.',
        message_too_long: 'Message cannot exceed 2,000 characters.',
        spam_detected: 'Submission blocked by automated anti-spam verification.',
        rate_limited: 'Too many recent submissions from your connection. Please wait a few minutes and try again.',
        payload_too_large: 'Request payload exceeds the maximum allowed size.',
        method_not_allowed: 'HTTP method not allowed on this endpoint.',
        mailer_not_configured:
          'The Netlify function validated your payload, but RESEND_API_KEY or BREVO_API_KEY is not configured yet in Netlify environment secrets.',
        delivery_failed: 'The email gateway temporarily rejected the delivery. Please try again shortly.',
        invalid_json: 'Malformed JSON request payload.',
        network_error: 'Could not reach the Netlify serverless function. Check your network and try again.',
      },
      githubCardLabel: 'Source Code & Activity',
      linkedinCardLabel: 'Professional Network',
      lotusNeoCardLabel: 'Software Engineering Lab',
      cvCardLabel: 'Official Resume',
      cvCardAction: 'Download PDF Resume',
      locationLabel: 'Operating Base',
    },
    commandPalette: {
      placeholder: 'Type a section, action, or language...',
      empty: 'No matching commands found.',
      groupNavigation: 'Jump to Section',
      groupPreferences: 'Language & Appearance',
      groupActions: 'Direct Actions',
      switchToSpanish: 'Switch language to Español (Spanish)',
      switchToEnglish: 'Switch language to English (Active)',
      switchToLight: 'Switch to Daylight Blueprint (Light Mode)',
      switchToDark: 'Switch to Obsidian Atelier (Dark Mode)',
      copyDirectEmail: 'Copy email o.and871@gmail.com',
      downloadResume: 'Download CV in PDF format',
      openGithubProfile: 'Open GitHub profile (@Anderson-Oloroso)',
      openLinkedinProfile: 'Open LinkedIn profile (/in/Anderson-oloroso)',
      escHint: 'ESC to close',
    },
    footer: {
      craftedBy: 'Designed and engineered from scratch by Henrik Anderson Oloroso García',
      rights: '© 2026 Anderson-Oloroso · Guatemala City, Guatemala',
      backToTop: 'Back to top',
    },
  },
};
