import type { Experience, Project } from "../data/portfolio";
import { tech } from "../data/portfolio";

export type Locale = "pt-br" | "en" | "es";

export interface Translation {
  htmlLang: string;
  ogLocale: string;
  title: string;
  seoDescription: string;
  hero: {
    location: string;
    role: string;
    tagline: string;
    availability: string;
    copyEmail: string;
    copiedEmail: string;
    resumeLabel: string;
    resumeUrl: string;
    avatarZoomAria: string;
    avatarZoomTitle: string;
    avatarCloseAria: string;
  };
  sections: {
    about: string;
    experience: string;
    stack: string;
    ai: string;
    aiAside: string;
    projects: string;
    repositories: string;
    repositoriesAside: string;
  };
  nav: {
    ariaLabel: string;
    items: { id: string; label: string }[];
  };
  aboutParagraphs: string[];
  experience: Experience[];
  stackCategories: Record<string, string>;
  aiWorkflow: {
    intro: string;
    uses: { title: string; description: string }[];
    exampleLabel: string;
    example: string;
    toolsLabel: string;
  };
  applications: Project[];
  repositories: Project[];
  projectCard: {
    inDevText: string;
    upcomingText: string;
  };
  controls: {
    backToTop: string;
    themeAria: string;
    themeTitle: string;
    accentTitle: string;
    accentAria: string;
    a11yTitle: string;
    a11yAria: string;
    a11yReset: string;
    a11yFontSize: string;
    a11yFontDefault: string;
    a11yFontLarge: string;
    a11yFontExtra: string;
    a11yContrast: string;
    a11yMotion: string;
    on: string;
    off: string;
  };
}

export const translations: Record<Locale, Translation> = {
  "pt-br": {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    title: "Enoque Teixeira Barbosa — Desenvolvedor de Software · Sistemas Corporativos",
    seoDescription:
      "Desenvolvedor de software com mais de 4 anos em sistemas corporativos, APIs e integrações com Java e Spring, com foco em segurança da informação.",
    hero: {
      location: "Vitória da Conquista, BA, Brasil",
      role: "Desenvolvedor de Software · Sistemas Corporativos",
      tagline:
        "Mais de 4 anos desenvolvendo e evoluindo sistemas corporativos, de APIs e bancos de dados a integrações entre sistemas, principalmente com Java e Spring. Pós-graduando em Segurança da Informação e em Direito Digital, com foco em software seguro e confiável.",
      availability: "Disponível para projetos e oportunidades",
      copyEmail: "Copiar E-mail",
      copiedEmail: "E-mail copiado!",
      resumeLabel: "Currículo PDF",
      resumeUrl: "/curriculo-enoque.pdf",
      avatarZoomAria: "Ampliar foto de perfil",
      avatarZoomTitle: "Clique para ampliar",
      avatarCloseAria: "Fechar visualização",
    },
    sections: {
      about: "Sobre",
      experience: "Experiência",
      stack: "Stack & Ferramentas",
      ai: "Como uso IA",
      aiAside: "Projetos pessoais e estudos",
      projects: "Projetos & Aplicações",
      repositories: "Código & Repositórios",
      repositoriesAside: "GitLab & GitHub",
    },
    nav: {
      ariaLabel: "Navegação por seções",
      items: [
        { id: "sobre", label: "Sobre" },
        { id: "experiencia", label: "Experiência" },
        { id: "stack", label: "Stack" },
        { id: "ia", label: "Como uso IA" },
        { id: "projetos", label: "Projetos" },
        { id: "repositorios", label: "Repositórios" },
      ],
    },
    aboutParagraphs: [
      "Sou Bacharel em Sistemas de Informação e curso duas pós-graduações: Segurança da Informação e Direito Digital. Escolhi essa combinação porque, diante do aumento de vazamentos de dados e da rápida evolução da inteligência artificial, segurança e privacidade precisam fazer parte do software desde a concepção.",
      "Atuo de ponta a ponta no ciclo de desenvolvimento — do alinhamento de requisitos com o negócio à implementação, testes automatizados, implantação e evolução contínua em produção.",
      "Meu objetivo é unir engenharia de software, segurança e conformidade (LGPD, GDPR e boas práticas baseadas em normas ISO) para entregar sistemas robustos, seguros e sustentáveis, seja em times corporativos ou em projetos sob demanda.",
    ],
    experience: [
      {
        role: "Programador Java",
        company: "Quality Internet",
        period: "Out/2022 – Atual",
        current: true,
        summary:
          "Desenvolvimento e evolução de sistemas corporativos com Java e Spring, da concepção à produção.",
        highlights: [
          {
            area: "Requisitos & Produto",
            text: "Alinhamento com liderança e operadores do sistema para mapear necessidades e entregar melhorias práticas.",
          },
          {
            area: "Backend & Integrações",
            text: "APIs REST, gateways de pagamento, serviços fiscais eletrônicos e rotinas assíncronas com JobRunr.",
          },
          {
            area: "Dados & Qualidade",
            text: "Modelagem e otimização em bancos relacionais, com testes automatizados em JUnit, Mockito e Selenium.",
          },
        ],
      },
      {
        role: "Auxiliar Técnico em Informática",
        company: "FLEM",
        period: "Nov/2019 – Set/2022",
        current: false,
        summary:
          "Suporte técnico e apoio à informatização docente em ambiente escolar.",
        highlights: [
          {
            area: "Infraestrutura",
            text: "Manutenção de computadores, redes locais, impressoras e sistemas operacionais.",
          },
          {
            area: "Inovação & Ensino",
            text: "Implantação de votação digital escolar e apoio a ferramentas de ensino remoto.",
          },
          {
            area: "Capacitação",
            text: "Organização de minicursos internos para professores.",
          },
        ],
      },
      {
        role: "Estagiário de TI",
        company: "SESI",
        period: "Ago/2017 – Dez/2018",
        current: false,
        summary:
          "Suporte de TI de níveis 1 e 2 e apoio operacional aos usuários internos.",
        highlights: [
          {
            area: "Atendimento",
            text: "Gerenciamento de chamados e diagnóstico de inconsistências técnicas.",
          },
          {
            area: "Sistemas & Dados",
            text: "Controle básico de permissões, alimentação de sistemas e consistência de dados.",
          },
          {
            area: "Equipamentos",
            text: "Formatação, instalação de softwares e manutenção básica.",
          },
        ],
      },
    ],
    stackCategories: {
      "Backend & Integrações": "Backend & Integrações",
      "Dados & Infraestrutura": "Dados & Infraestrutura",
      "Frontend & Qualidade": "Frontend & Qualidade",
    },
    aiWorkflow: {
      intro:
        "Utilizo inteligência artificial como acelerador de produtividade nos meus projetos pessoais e estudos, da concepção à publicação — sempre com revisão técnica, cuidado com segurança e decisão final sob minha responsabilidade.",
      uses: [
        {
          title: "Da ideia ao produto",
          description:
            "Estruturo ideias iniciais em especificações técnicas e roteiros claros de implementação, acelerando a validação e a entrega.",
        },
        {
          title: "Orquestração de agentes",
          description:
            "Configuro fluxos com múltiplos agentes em paralelo e skills reutilizáveis para padronizar tarefas e ganhar escala no desenvolvimento.",
        },
        {
          title: "Qualidade, testes e revisão",
          description:
            "Apoio a criação de testes unitários, documentação técnica, refatoração e revisão de código em busca de falhas e melhorias.",
        },
        {
          title: "Estudo contínuo",
          description:
            "Aprofundo temas da pós-graduação com estudos de caso, cenários práticos de segurança e prática de idiomas.",
        },
      ],
      exampleLabel: "Exemplo prático:",
      example:
        "Este próprio portfólio foi evoluído com o apoio do Claude Code e do Gemini, onde defini a arquitetura, priorizei melhorias, revisei cada alteração e validei a publicação final.",
      toolsLabel: "Ferramentas:",
    },
    applications: [
      {
        title: "Zlink",
        description:
          "Gerenciador de links e favoritos com categorias, tags, importação/exportação via HTML (compatível com navegadores) e login social via Google.",
        url: "https://link.znoque.com.br",
        tags: [tech.java, tech.spring, tech.angular, tech.tailwind, tech.mongodb, tech.docker, tech.caddy, tech.cloudflare],
        badge: "Em Produção",
      },
      {
        title: "Portfólio",
        description:
          "Este site: página estática sem requisições a domínios externos, com política de segurança (CSP) restrita, navegação por teclado e verificação automática a cada publicação. Código aberto no GitHub.",
        url: "https://github.com/Znoque/portifolio-profissional",
        tags: [tech.astro, tech.typescript, tech.tailwind, tech.githubActions, tech.cloudflare],
        badge: "Em Produção",
      },
      {
        title: "Recompra",
        tags: [tech.java, tech.spring, tech.flutter, tech.postgresql, tech.docker],
        badge: "Em Desenvolvimento",
        loading: true,
      },
    ],
    repositories: [
      {
        title: "Estudos & Primeiros Projetos no GitLab",
        description:
          "Exercícios e projetos do período de formação, como bases em JSF e JPA/Hibernate e sistemas de locação de veículos. Um registro da minha evolução como desenvolvedor.",
        url: "https://gitlab.com/users/Znoque/projects",
        tags: [tech.java, tech.jsf, tech.hibernate, tech.git],
      },
      {
        title: "Projetos Abertos no GitHub",
        description:
          "Código-fonte deste portfólio em Astro, utilitários para ambiente Linux/Docker e futuros componentes públicos compartilhados com a comunidade.",
        url: "https://github.com/Znoque?tab=repositories",
        tags: [tech.git, tech.docker, tech.linux, tech.typescript],
      },
    ],
    projectCard: {
      inDevText: "Construindo arquitetura e funcionalidades...",
      upcomingText: "Planejamento e modelagem inicial...",
    },
    controls: {
      backToTop: "Voltar ao topo",
      themeAria: "Alternar tema",
      themeTitle: "Alternar tema claro/escuro",
      accentTitle: "Cor de destaque",
      accentAria: "Escolher cor de destaque",
      a11yTitle: "Acessibilidade",
      a11yAria: "Opções de acessibilidade",
      a11yReset: "Restaurar",
      a11yFontSize: "Tamanho do texto",
      a11yFontDefault: "Padrão",
      a11yFontLarge: "Grande",
      a11yFontExtra: "Extra",
      a11yContrast: "Alto contraste",
      a11yMotion: "Reduzir movimento",
      on: "Ligado",
      off: "Desligado",
    },
  },

  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "Enoque Teixeira Barbosa — Software Developer · Enterprise Systems",
    seoDescription:
      "Software developer with 4+ years building enterprise systems, APIs, and integrations with Java and Spring, focused on Information Security.",
    hero: {
      location: "Vitória da Conquista, BA, Brazil",
      role: "Software Developer · Enterprise Systems",
      tagline:
        "4+ years developing and evolving enterprise systems, from APIs and databases to system integrations, primarily with Java and Spring. Postgraduate student in Information Security and Digital Law, focused on secure and reliable software.",
      availability: "Available for projects and opportunities",
      copyEmail: "Copy Email",
      copiedEmail: "Email copied!",
      resumeLabel: "Resume PDF (PT)",
      resumeUrl: "/curriculo-enoque.pdf",
      avatarZoomAria: "Enlarge profile photo",
      avatarZoomTitle: "Click to enlarge",
      avatarCloseAria: "Close preview",
    },
    sections: {
      about: "About",
      experience: "Experience",
      stack: "Tech Stack & Tools",
      ai: "How I use AI",
      aiAside: "Personal projects & studies",
      projects: "Projects & Applications",
      repositories: "Code & Repositories",
      repositoriesAside: "GitLab & GitHub",
    },
    nav: {
      ariaLabel: "Section navigation",
      items: [
        { id: "sobre", label: "About" },
        { id: "experiencia", label: "Experience" },
        { id: "stack", label: "Stack" },
        { id: "ia", label: "How I use AI" },
        { id: "projetos", label: "Projects" },
        { id: "repositorios", label: "Repositories" },
      ],
    },
    aboutParagraphs: [
      "I hold a Bachelor's degree in Information Systems and am pursuing two postgraduate degrees: Information Security and Digital Law. I chose this combination because, amid rising data breaches and the rapid evolution of artificial intelligence, security and privacy must be built into software from conception.",
      "I work end-to-end across the development lifecycle — from aligning requirements with the business to implementation, automated testing, deployment, and continuous evolution in production.",
      "My goal is to combine software engineering, security, and compliance (LGPD, GDPR, and ISO-based best practices) to deliver robust, secure, and sustainable systems, whether in corporate teams or on-demand projects.",
    ],
    experience: [
      {
        role: "Java Developer",
        company: "Quality Internet",
        period: "Oct/2022 – Present",
        current: true,
        summary:
          "Development and evolution of enterprise systems with Java and Spring, from conception to production.",
        highlights: [
          {
            area: "Requirements & Product",
            text: "Alignment with leadership and system operators to map needs and deliver practical improvements.",
          },
          {
            area: "Backend & Integrations",
            text: "REST APIs, payment gateways, electronic tax services, and asynchronous routines with JobRunr.",
          },
          {
            area: "Data & Quality",
            text: "Relational database modeling and optimization, with automated tests in JUnit, Mockito, and Selenium.",
          },
        ],
      },
      {
        role: "IT Support Technician",
        company: "FLEM",
        period: "Nov/2019 – Sep/2022",
        current: false,
        summary:
          "Technical support and assistance for teacher digitalization in a school environment.",
        highlights: [
          {
            area: "Infrastructure",
            text: "Maintenance of computers, local networks, printers, and operating systems.",
          },
          {
            area: "Innovation & Teaching",
            text: "Implementation of digital school voting and support for remote learning tools.",
          },
          {
            area: "Training",
            text: "Organization of internal mini-courses for teachers.",
          },
        ],
      },
      {
        role: "IT Intern",
        company: "SESI",
        period: "Aug/2017 – Dec/2018",
        current: false,
        summary:
          "Tier 1 and 2 IT support and operational assistance for internal users.",
        highlights: [
          {
            area: "Support",
            text: "Ticket management and diagnosis of technical inconsistencies.",
          },
          {
            area: "Systems & Data",
            text: "Basic permission management, system data entry, and data consistency.",
          },
          {
            area: "Hardware",
            text: "OS formatting, software installation, and basic maintenance.",
          },
        ],
      },
    ],
    stackCategories: {
      "Backend & Integrações": "Backend & Integrations",
      "Dados & Infraestrutura": "Data & Infrastructure",
      "Frontend & Qualidade": "Frontend & Quality",
    },
    aiWorkflow: {
      intro:
        "I use artificial intelligence as a productivity accelerator in my personal projects and studies, from conception to release — always with technical review, security care, and final decision under my responsibility.",
      uses: [
        {
          title: "From idea to product",
          description:
            "I structure initial ideas into technical specifications and clear implementation roadmaps, accelerating validation and delivery.",
        },
        {
          title: "Agent orchestration",
          description:
            "I configure parallel multi-agent workflows and reusable skills to standardize tasks and scale development.",
        },
        {
          title: "Quality, testing & review",
          description:
            "I leverage AI to write unit tests, technical documentation, refactorings, and code reviews for bugs and improvements.",
        },
        {
          title: "Continuous learning",
          description:
            "I deepen postgraduate topics with case studies, practical security scenarios, and language practice.",
        },
      ],
      exampleLabel: "Practical example:",
      example:
        "This portfolio itself was evolved with the support of Claude Code and Gemini, where I defined the architecture, prioritized improvements, reviewed every change, and validated the final release.",
      toolsLabel: "Tools:",
    },
    applications: [
      {
        title: "Zlink",
        description:
          "Link and bookmark manager with favorites, categories, tags, HTML import/export (browser-compatible), and social login via Google.",
        url: "https://link.znoque.com.br",
        tags: [tech.java, tech.spring, tech.angular, tech.tailwind, tech.mongodb, tech.docker, tech.caddy, tech.cloudflare],
        badge: "In Production",
      },
      {
        title: "Portfolio",
        description:
          "This site: static page with zero external domain requests, strict Content Security Policy (CSP), keyboard navigation, and automated CI checks on every push. Open source on GitHub.",
        url: "https://github.com/Znoque/portifolio-profissional",
        tags: [tech.astro, tech.typescript, tech.tailwind, tech.githubActions, tech.cloudflare],
        badge: "In Production",
      },
      {
        title: "Recompra",
        tags: [tech.java, tech.spring, tech.flutter, tech.postgresql, tech.docker],
        badge: "In Development",
        loading: true,
      },
    ],
    repositories: [
      {
        title: "Studies & Early Projects on GitLab",
        description:
          "Academic exercises and early projects such as JSF and JPA/Hibernate foundations and vehicle rental systems. A record of my evolution as a developer.",
        url: "https://gitlab.com/users/Znoque/projects",
        tags: [tech.java, tech.jsf, tech.hibernate, tech.git],
      },
      {
        title: "Open Source on GitHub",
        description:
          "Source code for this Astro portfolio, Linux/Docker utilities, and upcoming public components shared with the community.",
        url: "https://github.com/Znoque?tab=repositories",
        tags: [tech.git, tech.docker, tech.linux, tech.typescript],
      },
    ],
    projectCard: {
      inDevText: "Building architecture and features...",
      upcomingText: "Initial planning and modeling...",
    },
    controls: {
      backToTop: "Back to top",
      themeAria: "Toggle theme",
      themeTitle: "Toggle light/dark theme",
      accentTitle: "Accent color",
      accentAria: "Choose accent color",
      a11yTitle: "Accessibility",
      a11yAria: "Accessibility options",
      a11yReset: "Reset",
      a11yFontSize: "Text size",
      a11yFontDefault: "Default",
      a11yFontLarge: "Large",
      a11yFontExtra: "Extra",
      a11yContrast: "High contrast",
      a11yMotion: "Reduce motion",
      on: "On",
      off: "Off",
    },
  },

  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    title: "Enoque Teixeira Barbosa — Desarrollador de Software · Sistemas Corporativos",
    seoDescription:
      "Desarrollador de software con más de 4 años en sistemas corporativos, APIs e integraciones con Java y Spring, enfocado en seguridad de la información.",
    hero: {
      location: "Vitória da Conquista, BA, Brasil",
      role: "Desarrollador de Software · Sistemas Corporativos",
      tagline:
        "Más de 4 años desarrollando y evolucionando sistemas corporativos, desde APIs y bases de datos hasta integraciones entre sistemas, principalmente con Java y Spring. Posgraduando en Seguridad de la Información y Derecho Digital, enfocado en software seguro y confiable.",
      availability: "Disponible para proyectos y oportunidades",
      copyEmail: "Copiar Correo",
      copiedEmail: "¡Correo copiado!",
      resumeLabel: "Currículum PDF (PT)",
      resumeUrl: "/curriculo-enoque.pdf",
      avatarZoomAria: "Ampliar foto de perfil",
      avatarZoomTitle: "Haz clic para ampliar",
      avatarCloseAria: "Cerrar vista previa",
    },
    sections: {
      about: "Sobre mí",
      experience: "Experiencia",
      stack: "Stack y Herramientas",
      ai: "Cómo uso IA",
      aiAside: "Proyectos personales y estudios",
      projects: "Proyectos y Aplicaciones",
      repositories: "Código y Repositorios",
      repositoriesAside: "GitLab y GitHub",
    },
    nav: {
      ariaLabel: "Navegación por secciones",
      items: [
        { id: "sobre", label: "Sobre mí" },
        { id: "experiencia", label: "Experiencia" },
        { id: "stack", label: "Stack" },
        { id: "ia", label: "Cómo uso IA" },
        { id: "projetos", label: "Proyectos" },
        { id: "repositorios", label: "Repositorios" },
      ],
    },
    aboutParagraphs: [
      "Soy Licenciado en Sistemas de Información y curso dos posgrados: Seguridad de la Información y Derecho Digital. Elegí esta combinación porque, ante el aumento de filtraciones de datos y la rápida evolución de la inteligencia artificial, la seguridad y la privacidad deben formar parte del software desde su concepción.",
      "Actúo de principio a fin en el ciclo de desarrollo: desde la alineación de requisitos con el negocio hasta la implementación, pruebas automatizadas, despliegue y evolución continua en producción.",
      "Mi objetivo es unir ingeniería de software, seguridad y cumplimiento (LGPD, GDPR y buenas prácticas basadas en normas ISO) para entregar sistemas robustos, seguros y sostenibles, tanto en equipos corporativos como en proyectos bajo demanda.",
    ],
    experience: [
      {
        role: "Programador Java",
        company: "Quality Internet",
        period: "Oct/2022 – Actualidad",
        current: true,
        summary:
          "Desarrollo y evolución de sistemas corporativos con Java y Spring, desde la concepción hasta producción.",
        highlights: [
          {
            area: "Requisitos y Producto",
            text: "Alineación con liderazgo y operadores del sistema para mapear necesidades y entregar mejoras prácticas.",
          },
          {
            area: "Backend e Integraciones",
            text: "APIs REST, pasarelas de pago, servicios fiscales electrónicos y rutinas asíncronas con JobRunr.",
          },
          {
            area: "Datos y Calidad",
            text: "Modelado y optimización en bases de datos relacionales, con pruebas automatizadas en JUnit, Mockito y Selenium.",
          },
        ],
      },
      {
        role: "Auxiliar Técnico en Informática",
        company: "FLEM",
        period: "Nov/2019 – Sep/2022",
        current: false,
        summary:
          "Soporte técnico y apoyo a la digitalización docente en entorno escolar.",
        highlights: [
          {
            area: "Infraestructura",
            text: "Mantenimiento de computadoras, redes locales, impresoras y sistemas operativos.",
          },
          {
            area: "Innovación y Enseñanza",
            text: "Implementación de votación digital escolar y apoyo a herramientas de enseñanza remota.",
          },
          {
            area: "Capacitación",
            text: "Organización de minicursos internos para profesores.",
          },
        ],
      },
      {
        role: "Pasante de TI",
        company: "SESI",
        period: "Ago/2017 – Dic/2018",
        current: false,
        summary:
          "Soporte de TI de niveles 1 y 2 y apoyo operativo a los usuarios internos.",
        highlights: [
          {
            area: "Atención",
            text: "Gestión de tickets y diagnóstico de inconsistencias técnicas.",
          },
          {
            area: "Sistemas y Datos",
            text: "Control básico de permisos, carga de sistemas y consistencia de datos.",
          },
          {
            area: "Equipos",
            text: "Formateo, instalación de software y mantenimiento básico.",
          },
        ],
      },
    ],
    stackCategories: {
      "Backend & Integrações": "Backend e Integraciones",
      "Dados & Infraestrutura": "Datos e Infraestructura",
      "Frontend & Qualidade": "Frontend y Calidad",
    },
    aiWorkflow: {
      intro:
        "Utilizo inteligencia artificial como acelerador de productividad en mis proyectos personales y estudios, desde la concepción hasta la publicación — siempre con revisión técnica, cuidado de seguridad y decisión final bajo mi responsabilidad.",
      uses: [
        {
          title: "De la idea al producto",
          description:
            "Estructuro ideas iniciales en especificaciones técnicas y hojas de ruta claras, acelerando la validación y entrega.",
        },
        {
          title: "Orquestación de agentes",
          description:
            "Configuro flujos con múltiples agentes en paralelo y skills reutilizables para estandarizar tareas y escalar el desarrollo.",
        },
        {
          title: "Calidad, pruebas y revisión",
          description:
            "Apoyo la creación de pruebas unitarias, documentación técnica, refactorización y revisión de código en busca de fallos y mejoras.",
        },
        {
          title: "Estudio continuo",
          description:
            "Profundizo temas del posgrado con casos de estudio, escenarios prácticos de seguridad y práctica de idiomas.",
        },
      ],
      exampleLabel: "Ejemplo práctico:",
      example:
        "Este mismo portafolio fue evolucionado con el apoyo de Claude Code y Gemini, donde definí la arquitectura, prioricé mejoras, revisé cada cambio y validé la publicación final.",
      toolsLabel: "Herramientas:",
    },
    applications: [
      {
        title: "Zlink",
        description:
          "Gestor de enlaces y favoritos con categorías, etiquetas, importación/exportación en HTML (compatible con navegadores) e inicio de sesión social con Google.",
        url: "https://link.znoque.com.br",
        tags: [tech.java, tech.spring, tech.angular, tech.tailwind, tech.mongodb, tech.docker, tech.caddy, tech.cloudflare],
        badge: "En Producción",
      },
      {
        title: "Portafolio",
        description:
          "Este sitio: página estática sin peticiones a dominios externos, con política de seguridad (CSP) estricta, navegación por teclado y verificación automática en cada publicación. Código abierto en GitHub.",
        url: "https://github.com/Znoque/portifolio-profissional",
        tags: [tech.astro, tech.typescript, tech.tailwind, tech.githubActions, tech.cloudflare],
        badge: "En Producción",
      },
      {
        title: "Recompra",
        tags: [tech.java, tech.spring, tech.flutter, tech.postgresql, tech.docker],
        badge: "En Desarrollo",
        loading: true,
      },
    ],
    repositories: [
      {
        title: "Estudios y Primeros Proyectos en GitLab",
        description:
          "Ejercicios y proyectos de formación, como bases en JSF y JPA/Hibernate y sistemas de alquiler de vehículos. Un registro de mi evolución como desarrollador.",
        url: "https://gitlab.com/users/Znoque/projects",
        tags: [tech.java, tech.jsf, tech.hibernate, tech.git],
      },
      {
        title: "Proyectos Abiertos en GitHub",
        description:
          "Código fuente de este portafolio en Astro, utilidades para entorno Linux/Docker y futuros componentes públicos compartidos con la comunidad.",
        url: "https://github.com/Znoque?tab=repositories",
        tags: [tech.git, tech.docker, tech.linux, tech.typescript],
      },
    ],
    projectCard: {
      inDevText: "Construyendo arquitectura y funcionalidades...",
      upcomingText: "Planificación y modelado inicial...",
    },
    controls: {
      backToTop: "Volver arriba",
      themeAria: "Cambiar tema",
      themeTitle: "Cambiar tema claro/oscuro",
      accentTitle: "Color de acento",
      accentAria: "Elegir color de acento",
      a11yTitle: "Accesibilidad",
      a11yAria: "Opciones de accesibilidad",
      a11yReset: "Restablecer",
      a11yFontSize: "Tamaño del texto",
      a11yFontDefault: "Normal",
      a11yFontLarge: "Grande",
      a11yFontExtra: "Extra",
      a11yContrast: "Alto contraste",
      a11yMotion: "Reducir movimiento",
      on: "Activado",
      off: "Desactivado",
    },
  },
};
