// ============================================================================
//  CONTENIDO DEL PORTFOLIO — Gonzalo Matías Avalos
//  Todo el contenido sale de acá. Cada texto tiene su versión es / en.
// ============================================================================

export type Locale = "es" | "en";

export type Bilingual = { es: string; en: string };

export type Project = {
  title: string;
  description: Bilingual;
  tags: string[];
  repo?: string;
  demo?: string;
  image?: string;
};

export type SkillGroup = {
  category: Bilingual;
  items: string[];
};

export type Experience = {
  role: Bilingual;
  company: string;
  period: Bilingual;
  bullets: Bilingual[];
};

export type Education = {
  title: Bilingual;
  place: string;
  period: Bilingual;
};

export type Certification = {
  title: string;
  issuer: string;
  period: Bilingual;
  detail: Bilingual;
};

// --- Datos personales -------------------------------------------------------

export const profile = {
  name: "Gonzalo Avalos",
  role: {
    es: "Desarrollador Fullstack",
    en: "Fullstack Developer",
  } as Bilingual,
  tagline: {
    es: "Construyo soluciones web escalables con arquitectura limpia, y exploro Machine Learning, IA y Cloud.",
    en: "I build scalable web solutions with clean architecture, and explore Machine Learning, AI and Cloud.",
  } as Bilingual,
  email: "gonzalo0avalos@gmail.com",
  phone: "+54 11 2893-8088",
  location: {
    es: "Quilmes, Buenos Aires, Argentina",
    en: "Quilmes, Buenos Aires, Argentina",
  } as Bilingual,
  socials: {
    github: "https://github.com/gonzaloavalos29",
    linkedin: "https://www.linkedin.com/in/gonzalomatiasavalos",
    twitter: "",
  },
  // Poné tu CV en public/cv.pdf y dejá esto en "/cv.pdf" para mostrar el botón.
  resumeUrl: "/cv.pdf",
  // Tu foto: guardala en public/profile.jpg (o cambiá la ruta). "" para ocultar.
  avatar: "/profile.png",
};

// --- Sobre mí ---------------------------------------------------------------

export const about: Bilingual = {
  es: "Estudiante de Desarrollo de Software y Desarrollador Fullstack con experiencia práctica en Desarrollo Web y Ciencia de Datos. Tengo un historial comprobado en la construcción de soluciones escalables, desde aplicaciones web con arquitectura limpia hasta MVPs de Machine Learning. Me apasiona la tecnología Cloud, la IA y el aprendizaje continuo.",
  en: "Software Development student and Fullstack Developer with hands-on experience in Web Development and Data Science. I have a proven track record building scalable solutions, from web applications with clean architecture to Machine Learning MVPs. I'm passionate about Cloud technology, AI and continuous learning.",
};

// --- Experiencia ------------------------------------------------------------

export const experiences: Experience[] = [
  {
    role: { es: "Desarrollador Fullstack", en: "Fullstack Developer" },
    company: "Forte Innovation",
    period: { es: "Nov. 2026 — Presente", en: "Nov. 2026 — Present" },
    bullets: [
      {
        es: "Desarrollo SP-03 Smart Utility Management, un servicio de monitoreo de energía, agua y ambiente para un parque industrial inteligente, dentro del programa IndustriAI Hub.",
        en: "Building SP-03 Smart Utility Management, an energy, water and environment monitoring service for a smart industrial park, part of the IndustriAI Hub program.",
      },
      {
        es: "Construí el frontend en React y TypeScript: tablero con KPIs, vistas por rubro, panel de umbrales y reglas, tema claro/oscuro e internacionalización ES/EN.",
        en: "Built the React and TypeScript frontend: KPI dashboard, per-domain views, thresholds and rules panel, light/dark theme and ES/EN internationalization.",
      },
      {
        es: "Implementé la API en FastAPI sobre PostgreSQL + TimescaleDB, con autenticación JWT, control de acceso por roles (RBAC) y seguridad por fila (RLS).",
        en: "Implemented the FastAPI backend on PostgreSQL + TimescaleDB, with JWT authentication, role-based access control (RBAC) and row-level security (RLS).",
      },
      {
        es: "Dockericé el entorno completo y documenté la validación TRL-5 con casos de prueba y evidencia reproducible.",
        en: "Dockerized the full environment and documented the TRL-5 validation with test cases and reproducible evidence.",
      },
    ],
  },
  {
    role: { es: "Desarrollador Web Fullstack", en: "Fullstack Web Developer" },
    company: "ForIT Software Factory",
    period: { es: "Feb. 2026 — Presente", en: "Feb. 2026 — Present" },
    bullets: [
      {
        es: "Desarrollé la app de reconocimientos de ForIT, una red social interna con medallas digitales y feed de equipo, en un monorepo con arquitectura limpia, React, Tailwind CSS y Prisma.",
        en: "Built ForIT's recognitions app, an internal social network with digital badges and a team feed, in a clean-architecture monorepo with React, Tailwind CSS and Prisma.",
      },
      {
        es: "En ZLE Store, un e-commerce mayorista en producción para un cliente, trabajé sobre la gestión de pedidos: listado con filtros persistentes y vista compacta, armado de pedidos por condición de venta y stock por depósito, y etiquetas de pedido protegidas con token firmado.",
        en: "On ZLE Store, a wholesale e-commerce in production for a client, I worked on order management: an order list with persistent filters and a compact view, order building by sale condition and per-warehouse stock, and order labels protected by a signed token.",
      },
      {
        es: "Cubrí con tests los casos de uso de pedidos y stock, y documenté cada entrega con reportes de QA y evidencia.",
        en: "Covered the order and stock use cases with tests, and documented each delivery with QA reports and evidence.",
      },
      {
        es: "Trabajé con flujo de pull requests, code review y ramas por release, en monorepos con TypeScript, Docker, Yarn/pnpm y ESLint.",
        en: "Worked with a pull request flow, code review and release branches, in monorepos with TypeScript, Docker, Yarn/pnpm and ESLint.",
      },
    ],
  },
];

// --- Proyectos --------------------------------------------------------------

export const projects: Project[] = [
  {
    title: "Veta Brava — Cuchillería de autor",
    description: {
      es: "Tienda online de cuchillos de autor con estética editorial: catálogo, carrito y panel de administración para gestionar productos. Corre sobre Cloudflare Workers con base de datos D1 y Drizzle ORM.",
      en: "Online store for handcrafted knives with an editorial look: catalog, cart and an admin panel to manage products. Runs on Cloudflare Workers with a D1 database and Drizzle ORM.",
    },
    tags: ["React", "Next.js", "Cloudflare Workers", "Drizzle", "Tailwind CSS"],
    image: "/projects/veta-brava.png",
  },
  {
    title: "IndustriAI Hub — Smart Utility Management",
    description: {
      es: "Plataforma de monitoreo industrial para un parque inteligente: landing bilingüe, módulos por servicio y panel de telemetría. Frontend en React con TanStack Router, API en FastAPI y Postgres + TimescaleDB con seguridad por fila (RLS).",
      en: "Industrial monitoring platform for a smart industrial park: bilingual landing, per-service modules and a telemetry dashboard. React frontend with TanStack Router, FastAPI backend and Postgres + TimescaleDB with row-level security (RLS).",
    },
    tags: ["React", "TanStack Router", "FastAPI", "TimescaleDB", "Docker"],
    image: "/projects/industriai-hub.png",
  },
  {
    title: "ZLE Store — E-commerce mayorista",
    description: {
      es: "E-commerce mayorista en producción, con tienda pública y panel de administración con analítica y proyección de stock, capital por depósito y forecast estacional. Monorepo con arquitectura limpia: dominio con casos de uso, API en Express + SQLite y frontend en React + Vite.",
      en: "Wholesale e-commerce in production, with a public storefront and an admin panel featuring stock analytics and projections, capital per warehouse and seasonal forecasting. Clean-architecture monorepo: domain with use cases, Express + SQLite API and React + Vite frontend.",
    },
    tags: ["React", "TypeScript", "Express", "SQLite", "Clean Architecture"],
    demo: "https://zlestore.com",
    image: "/projects/zle-store-analytics.png",
  },
  {
    title: "ForIT Reconocimientos — Red social interna",
    description: {
      es: "App interna para que los equipos se reconozcan entre sí: elegís a un compañero, le das una medalla digital (Sherlock del Bug, Ninja del PR, Destrabe Express…) y un mensaje, y aparece en el feed del equipo. Monorepo con arquitectura limpia: dominio compartido, API con Prisma y frontend en React con Tailwind CSS.",
      en: "Internal app for teams to recognize each other: pick a teammate, give them a digital badge (Bug Sherlock, PR Ninja, Express Unblocker…) and a message, and it shows up in the team feed. Clean-architecture monorepo: shared domain, Prisma API and a React frontend with Tailwind CSS.",
    },
    tags: ["React", "TypeScript", "Prisma", "Tailwind CSS", "Clean Architecture"],
    demo: "https://recognitions-app-1.onrender.com/",
    image: "/projects/forit-reconocimientos.png",
  },
  {
    title: "ForIT — Sitio web",
    description: {
      es: "Sitio web de ForIT Software Factory con renderizado del lado del servidor y página de talento. La página de talento suma, encima de los perfiles de Airtable, los badges públicos de la app de reconocimientos, con caché y un flag para encender la integración.",
      en: "ForIT Software Factory's website with server-side rendering and a talent page. On top of the Airtable profiles, the talent page shows public badges from the recognitions app, with caching and a flag to turn the integration on.",
    },
    tags: ["React", "SSR", "Express", "Tailwind CSS", "Airtable"],
    demo: "https://forit.ar",
    image: "/projects/forit.png",
  },
  {
    title: "ChurnInsight — Predicción de abandono",
    description: {
      es: "MVP de Machine Learning desarrollado en un hackaton para predecir la intención de abandono de clientes. Hice el Análisis Exploratorio (EDA), limpieza de datos y entrenamiento de modelos (Random Forest, Regresión Logística), e integré el modelo en una API REST con Spring Boot. Prioricé F1-Score y Recall para minimizar falsos negativos.",
      en: "Machine Learning MVP built during a hackathon to predict customer churn. I handled Exploratory Data Analysis (EDA), data cleaning and model training (Random Forest, Logistic Regression), and integrated the model into a Spring Boot REST API. I prioritized F1-Score and Recall to minimize false negatives.",
    },
    tags: ["Python", "Machine Learning", "Spring Boot", "Java", "REST API"],
    repo: "",
    demo: "",
  },
];

// --- Skills -----------------------------------------------------------------

export const skills: SkillGroup[] = [
  {
    category: { es: "Lenguajes", en: "Languages" },
    items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "C# .NET"],
  },
  {
    category: { es: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    category: { es: "Backend", en: "Backend" },
    items: ["Node.js", "Express", "FastAPI", "Spring Boot", "Prisma"],
  },
  {
    category: { es: "Datos y ML", en: "Data & ML" },
    items: ["PostgreSQL", "SQLite", "Machine Learning", "Pandas", "ETL", "Looker Studio"],
  },
  {
    category: { es: "Cloud y herramientas", en: "Cloud & Tools" },
    items: ["Oracle Cloud (OCI)", "Docker", "Cloudflare Workers", "Git", "pnpm / Yarn"],
  },
];

// --- Educación --------------------------------------------------------------

export const education: Education[] = [
  {
    title: { es: "Tecnicatura Superior en Desarrollo de Software", en: "Higher Technical Degree in Software Development" },
    place: "IFTS N° 29",
    period: { es: "2024 — Presente", en: "2024 — Present" },
  },
];

// --- Certificaciones --------------------------------------------------------

export const certifications: Certification[] = [
  {
    title: "Business Intelligence",
    issuer: "Talento Tech — Agencia de Habilidades para el Futuro",
    period: { es: "Nov. 2026", en: "Nov. 2026" },
    detail: {
      es: "80 horas. Normalización y modelado de datos, y dashboards en Looker Studio. Proyecto final: diagnóstico de ventas de un e-commerce.",
      en: "80 hours. Data normalization and modeling, and dashboards in Looker Studio. Final project: sales diagnosis for an e-commerce business.",
    },
  },
  {
    title: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    period: { es: "Sep. 2026 — Vence sep. 2028", en: "Sep. 2026 — Expires Sep. 2028" },
    detail: {
      es: "Certificación oficial de Oracle en fundamentos de IA agéntica: agentes, herramientas y flujos autónomos sobre modelos de lenguaje.",
      en: "Official Oracle certification in agentic AI foundations: agents, tools and autonomous workflows on top of language models.",
    },
  },
  {
    title: "Cybersecurity Foundations Bootcamp",
    issuer: "Cybersecurity Institute — BASE4 Security",
    period: { es: "Ago. 2026 — Sep. 2026", en: "Aug. 2026 — Sep. 2026" },
    detail: {
      es: "Ocho módulos con examen final integrador: riesgos y cumplimiento, gestión de incidentes y forense digital, Blue Team, amenazas y TTPs, ethical hacking, AppSec y DevSecOps.",
      en: "Eight modules with a final comprehensive exam: risk and compliance, incident management and digital forensics, Blue Team, threats and TTPs, ethical hacking, AppSec and DevSecOps.",
    },
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    period: { es: "Ago. 2026", en: "Aug. 2026" },
    detail: {
      es: "Desarrollo de software asistido por IA con Claude Code: contexto del proyecto, herramientas y flujos de trabajo con agentes.",
      en: "AI-assisted software development with Claude Code: project context, tools and agent-driven workflows.",
    },
  },
  {
    title: "Python Essentials 1 y 2",
    issuer: "Cisco Networking Academy",
    period: { es: "Ene. 2025 — Ago. 2026", en: "Jan. 2025 — Aug. 2026" },
    detail: {
      es: "Programación en Python desde los fundamentos hasta la programación orientada a objetos, módulos, excepciones y manejo de archivos.",
      en: "Python programming from the fundamentals to object-oriented programming, modules, exceptions and file handling.",
    },
  },
  {
    title: "Iniciación a la Programación con Python",
    issuer: "Talento Tech — Agencia de Habilidades para el Futuro",
    period: { es: "Mar. 2026 — Jul. 2026", en: "Mar. 2026 — Jul. 2026" },
    detail: {
      es: "Lógica de programación, algoritmos y estructuras de datos. Bases de datos relacionales con SQLite3 y operaciones CRUD.",
      en: "Programming logic, algorithms and data structures. Relational databases with SQLite3 and CRUD operations.",
    },
  },
  {
    title: "Oracle Cloud Infrastructure Foundations Associate 2025",
    issuer: "Oracle",
    period: { es: "Nov. 2025 — Vence nov. 2027", en: "Nov. 2025 — Expires Nov. 2027" },
    detail: {
      es: "Certificación oficial de Oracle en los fundamentos de OCI: cómputo, redes, almacenamiento, seguridad e identidad. Preparada con la ruta de formación OCI de ONE.",
      en: "Official Oracle certification in OCI fundamentals: compute, networking, storage, security and identity. Prepared through ONE's OCI learning path.",
    },
  },
  {
    title: "ONE Tech Foundation G8 — Data Science",
    issuer: "Oracle + Alura LATAM",
    period: { es: "Dic. 2024 — Ago. 2025", en: "Dec. 2024 — Aug. 2025" },
    detail: {
      es: "Modelado de datos con Python, ETL, estadística y Machine Learning.",
      en: "Data modeling with Python, ETL, statistics and Machine Learning.",
    },
  },
  {
    title: "Programa Tu Empleo",
    issuer: "Fundación Empujar",
    period: { es: "Feb. 2025 — Jul. 2025", en: "Feb. 2025 — Jul. 2025" },
    detail: {
      es: "140 horas de formación en inserción laboral, comunicación y trabajo en equipo.",
      en: "140 hours of training in job readiness, communication and teamwork.",
    },
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    period: { es: "Feb. 2024", en: "Feb. 2024" },
    detail: {
      es: "Badge verificado. Fundamentos de ciberseguridad, amenazas comunes y buenas prácticas para proteger datos y dispositivos.",
      en: "Verified badge. Cybersecurity fundamentals, common threats and best practices to protect data and devices.",
    },
  },
];

// --- Textos de la UI --------------------------------------------------------

export const ui = {
  nav: {
    about: { es: "Sobre mí", en: "About" },
    experience: { es: "Experiencia", en: "Experience" },
    skills: { es: "Skills", en: "Skills" },
    projects: { es: "Proyectos", en: "Projects" },
    education: { es: "Formación", en: "Education" },
    contact: { es: "Contacto", en: "Contact" },
  },
  hero: {
    cta: { es: "Ver proyectos", en: "View projects" },
    contact: { es: "Contactame", en: "Get in touch" },
  },
  sections: {
    about: { es: "Sobre mí", en: "About me" },
    experience: { es: "Experiencia", en: "Experience" },
    skills: { es: "Lo que sé hacer", en: "What I do" },
    projects: { es: "Proyectos", en: "Projects" },
    education: { es: "Formación y certificaciones", en: "Education & certifications" },
    contact: { es: "Trabajemos juntos", en: "Let's work together" },
  },
  contact: {
    subtitle: {
      es: "¿Tenés un proyecto o una oportunidad? Escribime.",
      en: "Got a project or an opportunity? Drop me a line.",
    },
    button: { es: "Enviar email", en: "Send email" },
  },
  project: {
    code: { es: "Código", en: "Code" },
    live: { es: "Demo", en: "Live" },
  },
  education: {
    studies: { es: "Estudios", en: "Studies" },
    certs: { es: "Certificaciones", en: "Certifications" },
  },
  resume: { es: "Descargar CV", en: "Download CV" },
  footerRights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
};
