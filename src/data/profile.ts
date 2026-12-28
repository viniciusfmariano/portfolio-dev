// Fonte de dados do perfil. Texto base em ../../conteudo_portfolio.md
// Nao colocar telefone, endereco, dados financeiros, senhas ou tokens aqui.

import type { Locale } from "@/components/LanguageProvider";

export type LocalizedProfile = {
  headline: string;
  location: string;
  shortBio: string;
  about: readonly string[];
  studies: readonly string[];
  stack: {
    core: readonly string[];
    ai: readonly string[];
    learning: readonly string[];
  };
  areas: readonly {
    title: string;
    description: string;
  }[];
  ui: {
    nav: {
      projects: string;
      about: string;
      stack: string;
      contact: string;
      ariaMain: string;
      ariaMobile: string;
    };
    hero: {
      prefix: string;
      highlight1: string;
      middle: string;
      highlight2: string;
      suffix: string;
      ctaProjects: string;
      ctaContact: string;
      scrollLabel: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      empty: string;
      statusCompleted: string;
      statusInProgress: string;
      code: string;
      demo: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      cardTitle: string;
      studiesSuffix: string;
      yearsCaption: string;
      levelValue: string;
      levelCaption: string;
      availabilityTitle: string;
      availabilityMeta: string;
      ctaTitle: string;
      ctaLink: string;
    };
    focusAreas: {
      eyebrow: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      copyEmail: string;
      copied: string;
    };
    footer: {
      builtWith: string;
    };
  };
};

export const profile = {
  name: "Vinícius Mariano",
  firstName: "Vinícius",
  email: "viniciusfmariano@proton.me",
  startYear: 2014, // inicio da atuacao com tecnologia
  currentYear: 2026,
  links: {
    github: "https://github.com/viniciusfmariano",
    linkedin: "https://www.linkedin.com/in/viniciusfmariano/",
    services: "https://www.linkedin.com/services/page/a28b233493a52348a2/",
  },
  localized: {
    en: {
      headline:
        "Software Engineering & Applied AI | Python · Automation · AI Agents · Infrastructure & Security",
      location: "São Paulo, Brazil",
      shortBio:
        "Software engineer focused on automation, data, and applied AI. I build internal tools with Python and SQL and orchestrate AI agents with governance, grounded in a solid infrastructure and security foundation.",
      about: [
        "I work at the intersection of software engineering, applied AI, and infrastructure. I build internal applications and automation with Python and SQL designed to operate with simplicity, privacy, and security by default.",
        "My foundation comes from years of corporate IT operations — MSP, Microsoft 365, Windows Server and Linux, Active Directory, virtualization, and L3 support — giving me a production mindset where availability, security, and continuity matter as much as the code.",
      ],
      studies: [],
      stack: {
        core: [
          "Python",
          "SQL",
          "REST APIs",
          "PowerShell",
          "Bash",
          "Linux",
          "Windows Server",
          "Git",
        ],
        ai: [
          "LLMs",
          "Agent Orchestration",
          "Prompt Engineering",
          "AI Governance",
        ],
        learning: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
      },
      areas: [
        {
          title: "Software Engineering",
          description:
            "Internal applications, APIs, and SQL databases built to run cleanly in production.",
        },
        {
          title: "Applied AI & Agents",
          description:
            "Agent orchestration, prompt engineering, and AI governance.",
        },
        {
          title: "Automation & Data",
          description:
            "Python, PowerShell, and Bash workflows with structured data processing.",
        },
        {
          title: "Infrastructure & Security",
          description:
            "MSP operations, servers, networking, VPN, backup, and data protection compliance (LGPD).",
        },
      ],
      ui: {
        nav: {
          projects: "Projects",
          about: "About",
          stack: "Stack",
          contact: "Contact",
          ariaMain: "Main navigation",
          ariaMobile: "Main navigation (mobile)",
        },
        hero: {
          prefix: "I build",
          highlight1: "software",
          middle: "and",
          highlight2: "AI agents",
          suffix: "that solve real problems.",
          ctaProjects: "View projects",
          ctaContact: "Get in touch",
          scrollLabel: "Scroll down",
        },
        projects: {
          eyebrow: "Projects",
          heading: "What I've built",
          empty: "Coming soon — projects are being prepared for publication.",
          statusCompleted: "Completed",
          statusInProgress: "In progress",
          code: "Code",
          demo: "Live",
        },
        about: {
          eyebrow: "About",
          heading: "Code and infrastructure in the same place",
          cardTitle: "Who I am",
          studiesSuffix: "· studies",
          yearsCaption: "years building and sustaining technology",
          levelValue: "L3",
          levelCaption: "corporate infrastructure support & operations",
          availabilityTitle: "Available for projects",
          availabilityMeta: "São Paulo, Brazil (UTC−3) · hybrid or remote",
          ctaTitle: "Let's build something together?",
          ctaLink: "Get in touch →",
        },
        focusAreas: {
          eyebrow: "Focus Areas",
        },
        contact: {
          eyebrow: "Contact",
          heading: "Have a project in mind?",
          copyEmail: "Copy email",
          copied: "Copied!",
        },
        footer: {
          builtWith: "built with Next.js · Tailwind CSS · Motion",
        },
      },
    },
    pt: {
      headline:
        "Engenharia de Software & IA | Python · Automação · Agentes de IA · Infraestrutura & Segurança",
      location: "São Paulo, Brasil",
      shortBio:
        "Engenheiro de software focado em automação, dados e IA aplicada. Construo ferramentas internas em Python e SQL e oriento agentes de IA com governança, sobre uma base sólida de infraestrutura e segurança.",
      about: [
        "Trabalho na interseção entre engenharia de software, IA aplicada e infraestrutura. Desenvolvo aplicações internas e automações em Python e SQL pensadas para operar com simplicidade, privacidade e segurança por padrão.",
        "Minha base vem de anos de sustentação de TI corporativa — MSP, Microsoft 365, Windows Server e Linux, Active Directory, virtualização e suporte N3 — o que me dá visão de produção: disponibilidade, segurança e continuidade importam tanto quanto o código.",
      ],
      studies: [],
      stack: {
        core: [
          "Python",
          "SQL",
          "APIs REST",
          "PowerShell",
          "Bash",
          "Linux",
          "Windows Server",
          "Git",
        ],
        ai: [
          "LLMs",
          "Orquestração de agentes",
          "Engenharia de prompt",
          "Governança de IA",
        ],
        learning: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
      },
      areas: [
        {
          title: "Engenharia de Software",
          description:
            "Aplicações internas, APIs e bancos SQL pensados para operar com simplicidade.",
        },
        {
          title: "IA Aplicada & Agentes",
          description:
            "Orquestração de agentes, engenharia de prompt e governança de IA.",
        },
        {
          title: "Automação & Dados",
          description:
            "Rotinas em Python, PowerShell e Bash e tratamento estruturado de dados.",
        },
        {
          title: "Infraestrutura & Segurança",
          description:
            "MSP, servidores, redes, VPN, backup e conformidade com a LGPD.",
        },
      ],
      ui: {
        nav: {
          projects: "Projetos",
          about: "Sobre",
          stack: "Stack",
          contact: "Contato",
          ariaMain: "Principal",
          ariaMobile: "Principal (mobile)",
        },
        hero: {
          prefix: "Construo",
          highlight1: "software",
          middle: "e",
          highlight2: "agentes de IA",
          suffix: "que resolvem problemas reais.",
          ctaProjects: "Ver projetos",
          ctaContact: "Falar comigo",
          scrollLabel: "Rolar para baixo",
        },
        projects: {
          eyebrow: "Projetos",
          heading: "O que já construí",
          empty: "Em breve — projetos sendo organizados para publicação.",
          statusCompleted: "Concluído",
          statusInProgress: "Em andamento",
          code: "Código",
          demo: "Demo",
        },
        about: {
          eyebrow: "Sobre",
          heading: "Código e infraestrutura no mesmo lugar",
          cardTitle: "Quem sou",
          studiesSuffix: "· estudos",
          yearsCaption: "anos construindo e sustentando tecnologia",
          levelValue: "N3",
          levelCaption: "suporte e sustentação de infraestrutura corporativa",
          availabilityTitle: "Disponível para projetos",
          availabilityMeta: "São Paulo, Brasil (UTC−3) · híbrido ou remoto",
          ctaTitle: "Vamos construir algo juntos?",
          ctaLink: "Entrar em contato →",
        },
        focusAreas: {
          eyebrow: "Áreas de atuação",
        },
        contact: {
          eyebrow: "Contato",
          heading: "Tem um projeto em mente?",
          copyEmail: "Copiar e-mail",
          copied: "Copiado!",
        },
        footer: {
          builtWith: "feito com Next.js · Tailwind CSS · Motion",
        },
      },
    },
  } satisfies Record<Locale, LocalizedProfile>,
} as const;
