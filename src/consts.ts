import type { Site, Metadata, Socials, Bio, Project, NavLink } from "@types";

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
  {
    NAME: "datoga-plugins",
    DESCRIPTION: "Marketplace de plugins para Claude Code.",
    HREF: "https://github.com/datoga/datoga-plugins",
  },
];

// ============================================
// 📝 CONTACT
// ============================================

export const CONTACT_TEXT =
  "Si quieres contactar conmigo para algo o simplemente saludar, escríbeme por redes sociales o envíame un email.";
