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
  freelance: ['UI/UX', 'Web', 'CMS', 'Node.js', 'DDD', 'AWS S3', 'Python'],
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
  practices: {
    es: [
      'DDD',
      'Arquitectura hexagonal',
      'CQRS',
      'Patrón Repository',
      'Casos de uso',
      'SOLID',
      'Patrones de diseño',
      'Desarrollo guiado por specs',
      'Historias de usuario',
      'Flujos de trabajo con IA',
      'Skills para agentes de IA',
    ],
    en: [
      'DDD',
      'Hexagonal architecture',
      'CQRS',
      'Repository pattern',
      'Use cases',
      'SOLID',
      'Design patterns',
      'Spec-driven development',
      'User stories',
      'AI-assisted workflows',
      'AI agent skills',
    ],
  },
};

// Contenido de la página en español (es) e inglés (en).
export const PROFILES: Record<Lang, Profile> = {
  es: {
    ...shared,
    role: 'Ingeniero de Desarrollo de Software',
    now: { title: 'Ingeniero de Desarrollo de Software', text: 'Desarrollando proyectos' },
    headline:
      'Trabajo sobre todo con .NET y vengo del sector bancario, pero no me cierro a un solo stack: me muevo entre el backend, la base de datos y, cada vez más, en el frontend.',
    summary:
      'Ingeniero en Informática y Ciencias de la Computación con más de 5 años de experiencia en desarrollo de software, migración de sistemas legacy e integración de servicios.',
    about: [
      'Soy Ingeniero en Informática y Ciencias de la Computación por la Universidad UTE. Casi toda mi carrera ha girado alrededor de la banca: estuve en el equipo que levantó desde cero el core bancario de Banco Santander Perú hasta verlo en producción, desarrollé en GoForCustomer un CRM integrado con Genesys Cloud para el onboarding de tarjetas de crédito, y pasé más de tres años manteniendo y mejorando el sistema de Banco Solidario. Hoy estoy en Publipromueve, donde cuido el core del negocio y construyo funcionalidades nuevas a partir de specs e historias de usuario.',
      'Mi base es C# y .NET en el backend, y SQL Server y PostgreSQL para los datos, pero no me caso con una sola tecnología: he trabajado con Java y Node.js, y el frontend con Angular y React es donde más quiero crecer ahora. Disfruto migrar sistemas legacy, conectar servicios con proveedores externos y quedarme con un error de producción hasta dar con su causa real.',
      'Fuera de mi trabajo fijo, desde 2017 hago proyectos como freelance: sitios y aplicaciones web a medida que diseño, desarrollo y sigo manteniendo después de publicarlos. Ahora mismo estoy construyendo Ayni, una app para administrar condominios.',
    ],
    experience: [
      {
        company: 'Publipromueve S.A.',
        role: 'Especialista de Desarrollo',
        period: 'Jul. 2026 - Actualidad',
        story: [
          'Estoy a cargo del mantenimiento de las aplicaciones críticas del core del negocio, las que no se pueden caer. También desarrollo funcionalidades nuevas: parto de las specs y las historias de usuario, aclaro con el equipo lo que haga falta y las llevo hasta producción.',
          'El resto del día se va en incidentes y requerimientos en Jira, siempre contra un SLA. Es la parte que más disfruto, porque es investigar: leer logs hasta entender por qué falla un servicio, ajustar la consulta que lo vuelve lento y, de paso, dejar el código un poco más ordenado de lo que lo encontré.',
        ],
        tech: tech.publipromueve,
      },
      {
        company: 'Freelance',
        role: 'Desarrollador Web y de Aplicaciones',
        period: 'Abr. 2017 - Actualidad',
        story: [
          'Empecé en la universidad haciendo sitios web a medida para empresas y organizaciones, y nunca lo dejé. Me encargo de todo el proceso: el diseño, el desarrollo y el mantenimiento una vez que el sitio está publicado.',
          'Con el tiempo pasé de los sitios a las aplicaciones web a medida, que acompaño durante todo su ciclo de vida, desde el levantamiento de requisitos hasta el soporte en producción. Varios de estos trabajos están en la sección de proyectos.',
          'Uno de los más interesantes fue Arupo.io, una plataforma legaltech ecuatoriana de gestión del ciclo de vida de contratos (CLM). Con ella, abogados y empresas diseñan formularios que recopilan la información y la vuelcan en plantillas inteligentes con lógica condicional, que se arman desde un complemento de Word y sin programar. Me sumé para darle mantenimiento al backend en Node.js: lo limpié y optimicé sobre una arquitectura DDD con casos de uso, agregué mejoras y lo integré con AWS S3 para la carga de documentos y su generación con Python.',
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
          'Fue mi primer trabajo en banca, y empecé por lo grande: formé parte del equipo que construyó desde cero el core bancario de Banco Santander Perú. Trabajé en el módulo de clientes, que salió a producción junto con el resto del core. Después, con el mismo equipo, adaptamos ese módulo para Banistmo, en Panamá.',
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
      { title: 'Arquitectura y prácticas', items: skillItems.practices.es },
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
    role: 'Software Development Engineer',
    now: { title: 'Software Development Engineer', text: 'Building projects' },
    headline:
      "I mostly work with .NET and come from banking, but I'm not tied to a single stack: I move between the backend, the database and, more and more, the frontend.",
    summary:
      'Computer Science and Informatics Engineer with 5+ years of experience in software development, legacy system migration and service integration.',
    about: [
      "I'm a Computer Science and Informatics Engineer from Universidad UTE. Most of my career has revolved around banking: I was on the team that built Banco Santander Peru's core banking system from scratch and saw it go live, built a CRM integrated with Genesys Cloud for credit card onboarding at GoForCustomer, and spent over three years maintaining and improving Banco Solidario's system. Today I'm at Publipromueve, where I look after the core business systems and build new features from specs and user stories.",
      "My foundation is C# and .NET on the backend, and SQL Server and PostgreSQL for data, but I don't marry a single technology: I've worked with Java and Node.js, and frontend work with Angular and React is where I most want to grow right now. I enjoy migrating legacy systems, connecting services with external providers and sticking with a production bug until I find its real cause.",
      "Outside my full-time job, I've been freelancing since 2017: custom websites and web apps that I design, build and keep maintaining after launch. Right now I'm building Ayni, an app for managing condominiums.",
    ],
    experience: [
      {
        company: 'Publipromueve S.A.',
        role: 'Development Specialist',
        period: 'Jul. 2026 - Present',
        story: [
          "I'm in charge of maintaining the business-critical core applications, the ones that can't go down. I also build new features: I start from the specs and user stories, clear up whatever is needed with the team and take them all the way to production.",
          "The rest of the day goes to incidents and requests in Jira, always against an SLA. It's the part I enjoy most, because it's investigation: reading logs until I understand why a service fails, tuning the query that slows it down and, along the way, leaving the code a bit tidier than I found it.",
        ],
        tech: tech.publipromueve,
      },
      {
        company: 'Freelance',
        role: 'Web & Application Developer',
        period: 'Apr. 2017 - Present',
        story: [
          'I started in university building custom websites for companies and organizations, and never stopped. I handle the whole process: design, development and maintenance once the site is live.',
          'Over time I moved from websites to custom web applications, which I support through their whole lifecycle, from gathering requirements to production support. Several of these projects are in the projects section.',
          'One of the most interesting was Arupo.io, an Ecuadorian legaltech and contract lifecycle management (CLM) platform. Lawyers and companies use it to design forms that collect information and feed it into smart templates with conditional logic, built from a Word add-in and without code. I joined to maintain its Node.js backend: I cleaned it up and optimized it on a DDD architecture with use cases, added improvements and integrated it with AWS S3 for document uploads and document generation with Python.',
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
          "It was my first job in banking, and I started big: I was part of the team that built Banco Santander Peru's core banking system from scratch. I worked on the customer module, which went to production along with the rest of the core. Later, with the same team, we adapted that module for Banistmo in Panama.",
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
      { title: 'Architecture & practices', items: skillItems.practices.en },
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
