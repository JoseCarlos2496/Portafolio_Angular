import type { Lang } from '../core/i18n';
import { IconName } from '../shared/icon';

export interface Social {
  label: string;
  url: string;
  icon: IconName;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  /** Párrafos que cuentan qué hice en el puesto. */
  story: string[];
  tech: string[];
  url?: string;
}

export interface Project {
  /** 'app': aplicaciones propias; 'web': sitios hechos para clientes. */
  kind: 'app' | 'web';
  title: string;
  /** Etiqueta opcional junto al título, por ejemplo 'En desarrollo'. */
  status?: string;
  description?: string;
  tech: string[];
  /** Imagen en /public (ej: 'projects/mi-app.png'). Si no hay, la tarjeta se muestra sin portada. */
  image?: string;
  repo?: string;
  demo?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  initials: string;
  /** Logo en /public (header y sello sobre la foto). */
  logo: string;
  role: string;
  /** Tarjeta sobre la foto: título y texto. */
  now: { title: string; text: string };
  location: string;
  /** Zona horaria IANA para el reloj (ej: 'America/Guayaquil'). */
  timeZone: string;
  available: boolean;
  /** Foto en /public (ej: 'avatar.jpg'). Si se deja vacío, se muestran las iniciales. */
  avatar: string;
  /** Hoja de vida en /public, una por idioma. Los dos botones se muestran siempre. */
  cv: Record<Lang, string>;
  email: string;
  headline: string;
  summary: string;
  about: string[];
  socials: Social[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education;
  languages: Language[];
  courses: string[];
}

// Datos comunes a ambos idiomas

const shared = {
  name: 'Jose Carlos Araujo',
  initials: 'JA',
  logo: 'img/logo.webp',
  location: 'Quito, Ecuador',
  timeZone: 'America/Guayaquil',
  available: false,
  avatar: 'img/avatar.webp',
  cv: { es: 'cv/CV-Jose-Araujo-ES.pdf', en: 'cv/CV-Jose-Araujo-EN.pdf' },
  email: 'josec.araujom@gmail.com',
  socials: [
    { label: 'Email', url: 'mailto:josec.araujom@gmail.com', icon: 'mail' },
    { label: 'GitHub', url: 'https://github.com/JoseCarlos2496', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/araujojc96', icon: 'linkedin' },
    { label: 'X', url: 'https://x.com/jocaram96', icon: 'x' },
    { label: 'Discord', url: 'https://discord.com/users/513935615440584705', icon: 'discord' },
  ] as Social[],
  courses: [
    'JavaScript and React for Beginners: Create 12 projects (Udemy)',
    'React Native Expo: Creando un TripAdvisor de Restaurantes (Udemy)',
    'Aprende ASP.NET Core MVC 6 Haciendo Proyectos Desde Cero (Udemy)',
    'React: De cero a experto (Hooks y MERN) (Udemy)',
    'Introducción al desarrollo backend con Express (Crehana)',
    'Fundamentos de React (Crehana)',
    'Fundamentos de Node.js (Crehana)',
    'TypeScript desde cero (Crehana)',
    'Seguridad de la información (Crehana)',
  ],
};

const tech = {
  publipromueve: ['.NET 8', '.NET 9', '.NET 10', 'C#', 'Jira', 'PostgreSQL', 'Redis', 'AWS'],
  freelance: ['UI/UX', 'Web', 'CMS'],
  banco: ['C#', 'ASP.NET', '.NET Core', 'MVC 5', 'SQL Server', 'REST', 'SOAP'],
  goforcustomer: [
    'ASP.NET Core',
    'Entity Framework',
    'Dapper',
    'SQL Server',
    'Azure DevOps',
    'Genesys Cloud',
  ],
  clearminds: ['Java', 'JavaScript', 'MySQL', 'Liquibase', 'AWS', 'Jenkins'],
  sherwin: ['Soporte', 'Windows'],
  ute: ['Java', 'JSF', 'SQL Server'],
};

const skillItems = {
  backend: [
    'C#',
    '.NET Core',
    '.NET Framework',
    'ASP.NET MVC',
    'Entity Framework',
    'Dapper',
    'Java',
    'Node.js',
    'NestJS',
    'REST',
    'SOAP',
  ],
  frontend: ['Angular', 'React', 'TypeScript', 'JavaScript', 'CMS'],
  data: ['SQL Server', 'PostgreSQL', 'MySQL', 'Liquibase', 'Redis', 'MongoDB'],
  tools: ['Azure', 'AWS', 'Jenkins', 'Jira', 'Genesys Cloud', 'Office'],
};

// Contenido de la página en español (es) e inglés (en).
export const PROFILES: Record<Lang, Profile> = {
  es: {
    ...shared,
    role: 'Desarrollador de Software',
    now: { title: 'Ingeniero de Desarrollo de Software', text: 'Desarrollando proyectos' },
    headline:
      'Desarrollador .NET con experiencia en banca. Me ocupo del backend y la base de datos, y de la interfaz cuando el proyecto lo necesita.',
    summary:
      'Ingeniero en Informática y Ciencias de la Computación con más de 5 años de experiencia en desarrollo de software, migración de sistemas legacy e integración de servicios.',
    about: [
      'Soy Ingeniero en Informática y Ciencias de la Computación por la Universidad UTE. Mi carrera se ha centrado en el sector financiero: trabajé en el core bancario de Banco Santander Perú, que se construyó desde cero y salió a producción, y durante más de tres años mantuve y mejoré el sistema de Banco Solidario.',
      'Trabajo principalmente con C# y .NET en el backend, SQL Server para datos y Angular o React en el frontend. Me gusta migrar sistemas legacy a tecnologías modernas, integrar servicios con proveedores externos y encontrar la causa real de los errores en producción.',
      'En paralelo, desde 2017 diseño y desarrollo sitios web a medida para empresas y organizaciones como freelance.',
    ],
    experience: [
      {
        company: 'Publipromueve S.A.',
        role: 'Especialista de Desarrollo',
        period: 'Jul. 2026 - Actualidad',
        story: [
          'Me encargo de aplicaciones críticas del core del negocio. Las estoy migrando por etapas de .NET 8 a .NET 9 mientras siguen en uso.',
          'El día a día son incidentes y requerimientos en Jira con SLA: leer logs hasta entender por qué falla un servicio, ajustar la consulta que lo vuelve lento y dejar el código un poco más ordenado de lo que estaba.',
        ],
        tech: tech.publipromueve,
      },
      {
        company: 'Freelance',
        role: 'Desarrollador Web',
        period: 'Abr. 2017 - Actualidad',
        story: [
          'Desde la universidad hago sitios web a medida para empresas y organizaciones. Me encargo del diseño, el desarrollo y el mantenimiento una vez publicados. Algunos están en la sección de proyectos.',
        ],
        tech: tech.freelance,
      },
      {
        company: 'Banco Solidario S.A.',
        role: 'Ingeniero de Desarrollo',
        period: 'Dic. 2022 - Jun. 2026',
        story: [
          'El proyecto en el que más trabajé fue la migración del API Gateway interno de .NET Framework a .NET Core. Es la pieza que conecta el core bancario con la aplicación propia de prospección y onboarding: recibe las llamadas REST, valida la sesión que viaja en las cabeceras XML y las traslada a los servicios SOAP del core.',
          'También integré a los proveedores con los que trabaja el banco, como Registro Civil, Equifax y Aval Buró, además de herramientas como Mailgun para el envío de correos.',
          'Más allá de los proyectos, me ocupé del core en el día a día: mejoras continuas, mantenimiento y resolución de incidentes, desde el código en C# hasta los procedimientos almacenados y procesos por lotes en SQL Server.',
        ],
        tech: tech.banco,
      },
      {
        company: 'GoForCustomer S.A.',
        role: 'Desarrollador Junior',
        period: 'Feb. 2022 - Dic. 2022',
        story: [
          'Desarrollé un CRM integrado con Genesys Cloud para el onboarding de tarjetas de crédito. Lo usaban los asesores comerciales que ofrecen el producto, y ayudó a reducir los tiempos de onboarding y de entrega.',
          'El backend era ASP.NET Core con Entity Framework y Dapper sobre SQL Server, con pipelines en Azure DevOps. En paralelo mantenía sistemas en .NET Framework.',
        ],
        tech: tech.goforcustomer,
      },
      {
        company: 'Clearminds Consultores',
        role: 'Desarrollador Junior',
        period: 'Abr. 2021 - Feb. 2022',
        story: [
          'Mi primer trabajo en banca. Formé parte del equipo que construyó desde cero el core bancario de Banco Santander Perú; trabajé en el módulo de clientes, que salió a producción. Después desarrollé el mismo módulo para Banistmo.',
          'Trabajé con Java y JavaScript, procedimientos en MySQL, versionado de base de datos con Liquibase, monitoreo de APIs en AWS y despliegues con Jenkins y Azure.',
        ],
        tech: tech.clearminds,
      },
      {
        company: 'Sherwin Williams',
        role: 'Asistente de TI',
        period: 'Sep. 2019 - Mar. 2020',
        story: [
          'Di soporte técnico a usuarios, llevé el control del inventario de equipos y actualicé sistemas operativos.',
        ],
        tech: tech.sherwin,
      },
      {
        company: 'Universidad UTE',
        role: 'Desarrollador',
        period: 'Abr. 2019 - Sep. 2019',
        story: [
          'Antes de graduarme desarrollé el sistema de reservas e inventario del Laboratorio de Alimentos de la universidad, en Java con JSF.',
        ],
        tech: tech.ute,
      },
    ],
    projects: [
      {
        kind: 'app',
        title: 'Ayni',
        status: 'En desarrollo',
        description:
          'Ayni es una app para administrar condominios en Ecuador. Reúne en un solo lugar a la administración, la directiva, los guardias y los condóminos: reservas de áreas comunales, control de visitas, avisos y mensajes de la comunidad.',
        tech: [],
      },
      {
        kind: 'web',
        title: 'Mediación Comunitaria',
        description:
          'Diseño UI/UX e implementación integral de la plataforma web del proyecto de mediación comunitaria PRD (ARES / CCD). Trabajé en ella de 2017 a 2023.',
        tech: ['UI/UX', 'Web'],
        demo: 'https://mediacioncomunitaria.org',
      },
      {
        kind: 'web',
        title: 'Constructora Proyevit',
        description:
          'Sitio web corporativo. Sigo encargándome del mantenimiento y de actualizar el contenido.',
        tech: ['Web', 'Mantenimiento'],
        demo: 'https://proyevit.com',
      },
      {
        kind: 'web',
        title: 'Midecar S.A.',
        description:
          'Sitio web empresarial para una compañía de almacenamiento temporal aduanero, con su oferta de servicios logísticos y de comercio exterior.',
        tech: ['Web', 'UI/UX'],
        demo: 'https://midecar.ec',
      },
    ],
    skills: [
      { title: 'Backend', items: skillItems.backend },
      { title: 'Frontend', items: skillItems.frontend },
      { title: 'Bases de datos', items: skillItems.data },
      { title: 'Cloud y herramientas', items: skillItems.tools },
    ],
    education: {
      degree: 'Ingeniero en Informática y Ciencias de la Computación',
      school: 'Universidad UTE, Quito',
      period: '2014 - 2019',
    },
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio (B1)' },
    ],
  },

  en: {
    ...shared,
    role: 'Software Developer',
    now: { title: 'Software Development Engineer', text: 'Building projects' },
    headline:
      '.NET developer with a background in banking. I work on the backend and the database, and on the frontend when the project needs it.',
    summary:
      'Computer Science and Informatics Engineer with 5+ years of experience in software development, legacy system migration and service integration.',
    about: [
      "I'm a Computer Science and Informatics Engineer from Universidad UTE. My career has focused on the financial sector: I worked on Banco Santander Peru's core banking system, built from scratch and taken to production, and for over three years I maintained and improved Banco Solidario's banking system.",
      'I mainly work with C# and .NET on the backend, SQL Server for data, and Angular or React on the frontend. I enjoy migrating legacy systems to modern technologies, integrating services with external providers and tracking down the root cause of production issues.',
      'Alongside that, since 2017 I have been designing and building custom websites for companies and organizations as a freelancer.',
    ],
    experience: [
      {
        company: 'Publipromueve S.A.',
        role: 'Development Specialist',
        period: 'Jul. 2026 - Present',
        story: [
          "I look after business-critical core applications and I'm migrating them from .NET 8 to .NET 9 in stages while they stay in use.",
          "Day to day it's incidents and requests in Jira with SLAs: reading logs until I understand why a service fails, tuning the query that slows it down and leaving the code a bit tidier than I found it.",
        ],
        tech: tech.publipromueve,
      },
      {
        company: 'Freelance',
        role: 'Web Developer',
        period: 'Apr. 2017 - Present',
        story: [
          "Since university I've been building custom websites for companies and organizations. I handle the design, the development and the maintenance once they're live. Some of them are in the projects section.",
        ],
        tech: tech.freelance,
      },
      {
        company: 'Banco Solidario S.A.',
        role: 'Software Development Engineer',
        period: 'Dec. 2022 - Jun. 2026',
        story: [
          "The project I spent the most time on was migrating the internal API Gateway from .NET Framework to .NET Core. It connects the core banking system with the bank's own prospecting and onboarding app: it takes REST calls, validates the session carried in the XML headers and forwards them to the core's SOAP services.",
          'I also integrated the providers the bank works with, such as Registro Civil (the civil registry), Equifax and Aval Buró, plus tools like Mailgun for sending email.',
          'Beyond the projects, I looked after the core day to day: continuous improvements, maintenance and incident resolution, from the C# code down to the stored procedures and batch jobs in SQL Server.',
        ],
        tech: tech.banco,
      },
      {
        company: 'GoForCustomer S.A.',
        role: 'Junior Developer',
        period: 'Feb. 2022 - Dec. 2022',
        story: [
          'I built a CRM integrated with Genesys Cloud for credit card onboarding. It was used by the sales advisors who offer the product, and it helped cut onboarding and card delivery times.',
          'The backend was ASP.NET Core with Entity Framework and Dapper on SQL Server, with pipelines in Azure DevOps. Alongside that I maintained .NET Framework systems.',
        ],
        tech: tech.goforcustomer,
      },
      {
        company: 'Clearminds Consultores',
        role: 'Junior Developer',
        period: 'Apr. 2021 - Feb. 2022',
        story: [
          "My first job in banking. I was part of the team that built Banco Santander Peru's core banking system from scratch; I worked on the customer module, which went to production. Later I built the same module for Banistmo.",
          'I worked with Java and JavaScript, stored procedures in MySQL, database versioning with Liquibase, API monitoring on AWS and deployments with Jenkins and Azure.',
        ],
        tech: tech.clearminds,
      },
      {
        company: 'Sherwin Williams',
        role: 'IT Assistant',
        period: 'Sep. 2019 - Mar. 2020',
        story: [
          'I provided technical support to users, kept track of the hardware inventory and updated operating systems.',
        ],
        tech: ['Support', 'Windows'],
      },
      {
        company: 'Universidad UTE',
        role: 'Developer',
        period: 'Apr. 2019 - Sep. 2019',
        story: [
          "Before graduating I built the booking and inventory system for the university's Food Laboratory, in Java with JSF.",
        ],
        tech: tech.ute,
      },
    ],
    projects: [
      {
        kind: 'app',
        title: 'Ayni',
        status: 'In development',
        description:
          'Ayni is an app for managing residential condominiums in Ecuador. It brings the administration, the board, the security guards and the residents together in one place: common area bookings, visitor control, announcements and community messages.',
        tech: [],
      },
      {
        kind: 'web',
        title: 'Mediación Comunitaria',
        description:
          'UI/UX design and full implementation of the web platform for the PRD (ARES / CCD) community mediation project. I worked on it from 2017 to 2023.',
        tech: ['UI/UX', 'Web'],
        demo: 'https://mediacioncomunitaria.org',
      },
      {
        kind: 'web',
        title: 'Constructora Proyevit',
        description: 'Corporate website. I still handle its maintenance and content updates.',
        tech: ['Web', 'Maintenance'],
        demo: 'https://proyevit.com',
      },
      {
        kind: 'web',
        title: 'Midecar S.A.',
        description:
          'Business website for a temporary customs warehousing company, presenting its logistics and foreign trade services.',
        tech: ['Web', 'UI/UX'],
        demo: 'https://midecar.ec',
      },
    ],
    skills: [
      { title: 'Backend', items: skillItems.backend },
      { title: 'Frontend', items: skillItems.frontend },
      { title: 'Databases', items: skillItems.data },
      { title: 'Cloud & tools', items: skillItems.tools },
    ],
    education: {
      degree: 'Computer Science and Informatics Engineer',
      school: 'Universidad UTE, Quito',
      period: '2014 - 2019',
    },
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Intermediate (B1)' },
    ],
  },
};
