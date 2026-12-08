import type { Bio, Metadata, NavLink, Project, Talk } from "@types";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

// Calculate age dynamically
const birthDate = new Date("1983-06-09");
const today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();
const m = today.getMonth() - birthDate.getMonth();
if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
  age--;
}

export type Content = {
  locale: Locale;
  role: string;
  location: string;
  experience: string;
  bio: Bio;
  home: Metadata;
  navLinks: NavLink[];
  sections: { about: string; projects: string; talks: string; contact: string };
  sectionIds: { about: string; projects: string; talks: string; contact: string };
  projects: Project[];
  talks: Talk[];
  contactText: string;
  socialPreposition: string;
};

const es: Content = {
  locale: "es",
  role: "Senior Software Engineer — AI Agents @ Aircall",
  location: "Valencia, España",
  experience: "Más de 20 años de experiencia",
  bio: {
    GREETING: `Hola, soy David Torres y tengo ${age} años`,
    EMOJI: "👋🏻",
    PARAGRAPHS: [
      `Senior Software Engineer en Aircall, con más de 20 años de experiencia en desarrollo de software y actualmente centrado en agentes de IA.`,
      `Ingeniero Informático, desarrollador backend y entusiasta de Go. Me interesan la arquitectura de software, los agentes de IA y compartir lo que aprendo.`,
      `Fuera del trabajo: calistenia, ajedrez e inversión.`,
    ],
  },
  home: {
    TITLE: "Inicio",
    DESCRIPTION:
      "David Torres — Senior Software Engineer, AI Agents en Aircall. Ingeniero informático, desarrollador backend y entusiasta de Go. Valencia, España.",
  },
  navLinks: [
    { NAME: "Sobre mí", HREF: "#sobre-mi" },
    { NAME: "Proyectos", HREF: "#proyectos" },
    { NAME: "Charlas", HREF: "#charlas" },
    { NAME: "Contacto", HREF: "#contacto" },
  ],
  sections: { about: "Sobre mí", projects: "Proyectos", talks: "Charlas", contact: "Contacto" },
  sectionIds: { about: "sobre-mi", projects: "proyectos", talks: "charlas", contact: "contacto" },
  projects: [
    {
      NAME: "agents.index",
      DESCRIPTION: "Directorio público de agentes de IA, con API abierta.",
      HREF: "https://github.com/datoga/agents-index",
    },
  ],
  talks: [
    {
      NAME: "Arquitectura de alto rendimiento orientada a eventos con Go y Kafka",
      DESCRIPTION:
        "Cómo diseñar y construir una arquitectura orientada a eventos con Go y Kafka, exprimiendo productores y consumidores para maximizar la eficiencia.",
      HREF: "https://www.youtube.com/watch?v=OB-FtgCnQ7w",
      EVENT: "VLCTechFest",
      YEAR: "2022",
    },
    {
      NAME: "Haciendo QA a la velocidad de la luz",
      DESCRIPTION:
        "Con Carlos Sánchez: cómo llevar un ticket desde desarrollo hasta producción en menos de una hora manteniendo una alta calidad. QA como filosofía, no como un puesto o un equipo.",
      HREF: "https://www.youtube.com/watch?v=Gh4DE8MD9ls",
      EVENT: "VLC Testing",
      YEAR: "2022",
    },
  ],
  contactText:
    "Si quieres contactar conmigo para algo o simplemente saludar, escríbeme por redes sociales o envíame un email.",
  socialPreposition: "en",
};

const en: Content = {
  locale: "en",
  role: "Senior Software Engineer — AI Agents @ Aircall",
  location: "Valencia, Spain",
  experience: "20+ years of experience",
  bio: {
    GREETING: `Hi, I'm David Torres and I'm ${age} years old`,
    EMOJI: "👋🏻",
    PARAGRAPHS: [
      `Senior Software Engineer at Aircall, with 20+ years of experience in software development and currently focused on AI agents.`,
      `Computer Engineer, backend developer and Go enthusiast. I'm interested in software architecture, AI agents and sharing what I learn.`,
      `Outside of work: calisthenics, chess and investing.`,
    ],
  },
  home: {
    TITLE: "Home",
    DESCRIPTION:
      "David Torres — Senior Software Engineer, AI Agents at Aircall. Computer Engineer, backend developer and Go enthusiast. Valencia, Spain.",
  },
  navLinks: [
    { NAME: "About", HREF: "#about" },
    { NAME: "Projects", HREF: "#projects" },
    { NAME: "Talks", HREF: "#talks" },
    { NAME: "Contact", HREF: "#contact" },
  ],
  sections: { about: "About me", projects: "Projects", talks: "Talks", contact: "Contact" },
  sectionIds: { about: "about", projects: "projects", talks: "talks", contact: "contact" },
  projects: [
    {
      NAME: "agents.index",
      DESCRIPTION: "Public directory of AI agents, with an open API.",
      HREF: "https://github.com/datoga/agents-index",
    },
  ],
  talks: [
    {
      NAME: "Arquitectura de alto rendimiento orientada a eventos con Go y Kafka",
      DESCRIPTION:
        "How to design and build an event-driven architecture with Go and Kafka, squeezing producers and consumers to maximize efficiency.",
      HREF: "https://www.youtube.com/watch?v=OB-FtgCnQ7w",
      EVENT: "VLCTechFest",
      YEAR: "2022",
    },
    {
      NAME: "Haciendo QA a la velocidad de la luz",
      DESCRIPTION:
        "With Carlos Sánchez: how to take a ticket from development to production in under an hour while keeping high quality. QA as a philosophy, not a role or a team.",
      HREF: "https://www.youtube.com/watch?v=Gh4DE8MD9ls",
      EVENT: "VLC Testing",
      YEAR: "2022",
    },
  ],
  contactText:
    "If you'd like to get in touch, or just say hi, reach out on social media or send me an email.",
  socialPreposition: "on",
};

export const content: Record<Locale, Content> = { es, en };

export function getContent(locale: Locale): Content {
  return content[locale] ?? content[defaultLocale];
}
