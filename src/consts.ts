import type { Site, Metadata, Socials, Bio, Project, Talk, NavLink } from "@types";

// ============================================
// 🔧 SITE CONFIGURATION
// ============================================

export const SITE: Site = {
  NAME: "David Torres",
  EMAIL: "info@datoga.es",
};

export const ROLE = "Senior Software Engineer — AI Agents @ Aircall";
export const LOCATION = "Valencia, España";
export const EXPERIENCE = "Más de 20 años de experiencia";

// ============================================
// 👤 YOUR BIO & INTRODUCTION
// ============================================

// Calculate age dynamically
const birthDate = new Date("1983-06-09");
const today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();
const m = today.getMonth() - birthDate.getMonth();
if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
  age--;
}

export const BIO: Bio = {
  GREETING: `Hola, soy David Torres y tengo ${age} años`,
  EMOJI: "👋🏻",
  PARAGRAPHS: [
    `Senior Software Engineer en Aircall, con más de 20 años de experiencia en desarrollo de software y actualmente centrado en agentes de IA.`,
    `Ingeniero Informático, desarrollador backend y entusiasta de Go. Me interesan la arquitectura de software, los agentes de IA y compartir lo que aprendo.`,
    `Fuera del trabajo: calistenia, ajedrez e inversión.`,
  ],
};

// ============================================
// 📄 PAGE METADATA
// ============================================

export const HOME: Metadata = {
  TITLE: "Inicio",
  DESCRIPTION: "David Torres — Senior Software Engineer, AI Agents en Aircall. Ingeniero informático, desarrollador backend y entusiasta de Go. Valencia, España.",
};

// ============================================
// 🔗 SOCIAL LINKS
// ============================================

export const SOCIALS: Socials = [
  {
    NAME: "twitter",
    HREF: "https://twitter.com/datoga"
  },
  {
    NAME: "github",
    HREF: "https://github.com/datoga"
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/datoga",
  }
];

// ============================================
// 🧭 NAVIGATION
// ============================================

export const NAV_LINKS: NavLink[] = [
  {
    NAME: "Sobre mí",
    HREF: "#sobre-mi",
  },
  {
    NAME: "Proyectos",
    HREF: "#proyectos",
  },
  {
    NAME: "Charlas",
    HREF: "#charlas",
  },
  {
    NAME: "Contacto",
    HREF: "#contacto",
  },
];

// ============================================
// 💼 PROJECTS
// ============================================

export const PROJECTS: Project[] = [
  {
    NAME: "agents.index",
    DESCRIPTION: "Directorio público de agentes de IA, con API abierta.",
    HREF: "https://github.com/datoga/agents-index",
  },
];

// ============================================
// 🎤 TALKS
// ============================================

export const TALKS: Talk[] = [
  {
    NAME: "Arquitectura de alto rendimiento orientada a eventos con Go y Kafka",
    DESCRIPTION: "Cómo diseñar y construir una arquitectura orientada a eventos con Go y Kafka, exprimiendo productores y consumidores para maximizar la eficiencia.",
    HREF: "https://www.youtube.com/watch?v=OB-FtgCnQ7w",
    EVENT: "VLCTechFest",
    YEAR: "2022",
  },
  {
    NAME: "Haciendo QA a la velocidad de la luz",
    DESCRIPTION: "Con Carlos Sánchez: cómo llevar un ticket desde desarrollo hasta producción en menos de una hora manteniendo una alta calidad. QA como filosofía, no como un puesto o un equipo.",
    HREF: "https://www.youtube.com/watch?v=Gh4DE8MD9ls",
    EVENT: "VLC Testing",
    YEAR: "2022",
  },
];

// ============================================
// 📝 CONTACT
// ============================================

export const CONTACT_TEXT =
  "Si quieres contactar conmigo para algo o simplemente saludar, escríbeme por redes sociales o envíame un email.";
