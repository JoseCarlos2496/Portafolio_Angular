import type { Lang } from '../core/i18n';

/** Textos fijos de la interfaz (menú, botones, títulos). */
const es = {
  pageTitle: 'Jose Carlos Araujo | Desarrollador de Software',
  skip: 'Saltar al contenido',
  nav: {
    experience: 'Experiencia',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
  },
  home: 'Ir al inicio',
  mainNav: 'Principal',
  themeToLight: 'Cambiar a tema claro',
  themeToDark: 'Cambiar a tema oscuro',
  switchLang: 'Switch to English',
  openMenu: 'Abrir menú',
  hero: {
    available: 'Disponible para nuevos proyectos',
    greeting: 'Hola, soy',
    contact: 'Contáctame',
    cvEs: 'Hoja de vida (ES)',
    cvEn: 'Hoja de vida (EN)',
    photoAlt: 'Foto de',
    localTime: 'hora de Ecuador',
  },
  projects: {
    code: 'Código',
    visit: 'Ver sitio',
    open: 'Abrir app',
    apps: 'Aplicaciones',
    sites: 'Sitios web',
    screenshotAlt: 'Captura de',
  },
  about: {
    skills: 'Habilidades',
    education: 'Formación',
    languages: 'Idiomas',
    courses: 'Cursos',
  },
  contact: {
    title: '¿Un sistema en .NET o un sitio web?',
    highlight: 'Escríbeme.',
    text: 'Lo más rápido es por correo. También me encuentras en LinkedIn, X y Discord.',
    copy: 'Copiar correo',
    copied: '¡Copiado!',
    madeWith: 'Hecho con Angular.',
  },
};

export type UiStrings = typeof es;

const en: UiStrings = {
  pageTitle: 'Jose Carlos Araujo | Software Developer',
  skip: 'Skip to content',
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  home: 'Go to top',
  mainNav: 'Main',
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
  switchLang: 'Cambiar a español',
  openMenu: 'Open menu',
  hero: {
    available: 'Available for new projects',
    greeting: "Hi, I'm",
    contact: 'Contact me',
    cvEs: 'Resume (Spanish)',
    cvEn: 'Resume (English)',
    photoAlt: 'Photo of',
    localTime: 'Ecuador time',
  },
  projects: {
    code: 'Code',
    visit: 'Visit site',
    open: 'Open app',
    apps: 'Apps',
    sites: 'Websites',
    screenshotAlt: 'Screenshot of',
  },
  about: {
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
    courses: 'Courses',
  },
  contact: {
    title: 'A .NET system or a website?',
    highlight: 'Send me an email.',
    text: 'Email is the fastest way to reach me. You can also find me on LinkedIn, X and Discord.',
    copy: 'Copy email',
    copied: 'Copied!',
    madeWith: 'Built with Angular.',
  },
};

export const UI: Record<Lang, UiStrings> = { es, en };
