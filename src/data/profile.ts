// Fonte de dados do perfil. Texto base em ../../conteudo_portfolio.md
// Nao colocar telefone, endereco, dados financeiros, senhas, nomes internos ou tokens aqui.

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
        "AI & Full-Stack Engineer | Python, TypeScript, Next.js, Flask & SQL | Agentic AI (CLI/Copilot), AppSec (RBAC) & Cloud (GDPR/LGPD)",
      location: "São Paulo, Brazil (UTC−3 · Remote US/EU/BR)",
      shortBio:
        "AI & Full-Stack Engineer building secure web apps (TypeScript, Next.js, Flask, PostgreSQL/SQLite), CLI-driven AI agent workflows (Copilot), computer vision pipelines, and AppSec/RBAC architectures (GDPR & LGPD).",
      about: [
        "I work at the intersection of full-stack software engineering, applied AI (agentic CLI workflows), application security, and infrastructure. I build modular web apps and REST APIs with TypeScript, React 19, Next.js, Python, Flask, PostgreSQL, and SQLite — engineered for privacy, auditability, and security by default.",
        "My background in corporate IT operations and cybersecurity — MSP, Microsoft 365, Windows Server, Linux, Active Directory, Zabbix/Grafana, NOC/SOC, and Disaster Recovery — gives me a production mindset across the entire stack. Based in São Paulo (UTC−3) with 4–6h direct overlap for US and European teams.",
      ],
      studies: [],
      stack: {
        core: [
          "TypeScript",
          "React 19",
          "Next.js",
          "Tailwind CSS",
          "Python",
          "Flask",
          "PostgreSQL",
          "SQLite",
          "REST APIs",
          "Docker",
          "Linux",
          "Git",
        ],
        ai: [
          "AI CLI Agents",
          "Copilot",
          "Prompt Caching & FinOps",
          "PII Redaction",
          "AI Governance (GDPR/LGPD)",
          "OpenCV",
          "FFmpeg",
        ],
        learning: [
          "RBAC & AppSec",
          "PBKDF2 / scrypt / JWT",
          "Zero-Leak Gateways",
          "Origin CSRF & Rate-Limit",
          "Windows Server",
          "Zabbix / Grafana",
          "AES-256 Backups",
        ],
      },
      areas: [
        {
          title: "Full-Stack Web & APIs",
          description:
            "TypeScript, React 19, Next.js, Flask Blueprints, PostgreSQL/SQLite, DOM-safe UIs, bilingual EN/PT UX, and automated RBAC/E2E tests.",
        },
        {
          title: "Agentic AI (CLI/Copilot)",
          description:
            "Multi-agent orchestration via AI CLI, prompt-cache FinOps, automated PII/secret redaction, and GDPR/LGPD human-in-the-loop governance.",
        },
        {
          title: "Computer Vision & Data",
          description:
            "Python automation with OpenCV, Pillow, NumPy, and FFmpeg (face-free cropping, anti-AI watermarking) plus SHA-256 deduplicated ingestion.",
        },
        {
          title: "AppSec, Cloud & Infra",
          description:
            "Granular RBAC, scrypt/PBKDF2, JWT, zero-leak gateways, Docker, zero-trust segmentation, AES-256 offsite backups, MSP & Disaster Recovery.",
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
          highlight1: "secure apps",
          middle: "and",
          highlight2: "AI agents",
          suffix: "ready for production.",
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
          heading: "Full-stack code, AppSec, and infrastructure together",
          cardTitle: "Who I am",
          studiesSuffix: "· studies",
          yearsCaption: "years building and sustaining technology",
          levelValue: "UTC−3",
          levelCaption: "4–6h direct overlap with US & EU teams",
          availabilityTitle: "Open to remote B2B / contractor roles",
          availabilityMeta: "US · EU · BR (UTC−3) · hybrid or remote",
          ctaTitle: "Let's build something together?",
          ctaLink: "Get in touch →",
        },
        focusAreas: {
          eyebrow: "Focus Areas",
        },
        contact: {
          eyebrow: "Contact",
          heading: "Have a project or role in mind?",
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
        "AI Engineer & Full-Stack Developer | Python, TypeScript, Next.js, Flask & SQL | AI Agents (CLI/Copilot), AppSec (RBAC) & Cloud (LGPD/GDPR)",
      location: "São Paulo, Brasil (UTC−3 · Remote BR/US/EU)",
      shortBio:
        "AI Engineer e Desenvolvedor Full-Stack focado em aplicações web seguras (TypeScript, Next.js, Flask, PostgreSQL/SQLite), agentes via AI CLI (Copilot), visão computacional e AppSec/RBAC (LGPD & GDPR).",
      about: [
        "Atuo na interseção entre engenharia full-stack, IA aplicada (fluxos via AI CLI / Copilot), segurança de aplicações (AppSec) e infraestrutura. Construo aplicações web modulares e APIs REST em TypeScript, React 19, Next.js, Python, Flask, PostgreSQL e SQLite — pensadas para privacidade, auditabilidade e segurança por padrão.",
        "Minha base em operações de TI corporativa e cibersegurança — MSP, Microsoft 365, Windows Server, Linux, Active Directory, Zabbix/Grafana, NOC/SOC e Disaster Recovery — traz visão real de produção. Base em São Paulo (UTC−3), com 4–6h de sobreposição direta com equipes nos EUA e Europa.",
      ],
      studies: [],
      stack: {
        core: [
          "TypeScript",
          "React 19",
          "Next.js",
          "Tailwind CSS",
          "Python",
          "Flask",
          "PostgreSQL",
          "SQLite",
          "APIs REST",
          "Docker",
          "Linux",
          "Git",
        ],
        ai: [
          "Agentes via AI CLI",
          "Copilot",
          "Prompt Caching & FinOps",
          "Redação PII",
          "Governança IA (LGPD/GDPR)",
          "OpenCV",
          "FFmpeg",
        ],
        learning: [
          "RBAC & AppSec",
          "PBKDF2 / scrypt / JWT",
          "Gateways Zero-Leak",
          "CSRF Origin & Rate-Limit",
          "Windows Server",
          "Zabbix / Grafana",
          "Backup AES-256",
        ],
      },
      areas: [
        {
          title: "Full-Stack Web & APIs",
          description:
            "TypeScript, React 19, Next.js, Flask Blueprints, PostgreSQL/SQLite, UIs DOM-safe, interfaces EN/PT e testes automatizados RBAC/E2E.",
        },
        {
          title: "IA Aplicada (CLI/Copilot)",
          description:
            "Orquestração multiagente via AI CLI, FinOps/prompt caching, redação automatizada de PII/segredos e governança LGPD & GDPR.",
        },
        {
          title: "Visão Computacional & Dados",
          description:
            "Pipelines Python com OpenCV, Pillow, NumPy e FFmpeg (recorte sem rosto, marca d'água anti-IA) e ingestão com deduplicação SHA-256.",
        },
        {
          title: "AppSec, Cloud & Infra",
          description:
            "RBAC granular, scrypt/PBKDF2, JWT, gateways zero-leak, Docker, segmentação zero-trust, backups AES-256, MSP e Disaster Recovery.",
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
          highlight1: "apps seguros",
          middle: "e",
          highlight2: "agentes de IA",
          suffix: "prontos para produção.",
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
          heading: "Código full-stack, AppSec e infraestrutura no mesmo lugar",
          cardTitle: "Quem sou",
          studiesSuffix: "· estudos",
          yearsCaption: "anos construindo e sustentando tecnologia",
          levelValue: "UTC−3",
          levelCaption: "4–6h de overlap direto com EUA e Europa",
          availabilityTitle: "Disponível para contratos B2B / PJ e remoto global",
          availabilityMeta: "BR · US · EU (UTC−3) · híbrido ou remoto",
          ctaTitle: "Vamos construir algo juntos?",
          ctaLink: "Entrar em contato →",
        },
        focusAreas: {
          eyebrow: "Áreas de atuação",
        },
        contact: {
          eyebrow: "Contato",
          heading: "Tem um projeto ou vaga em mente?",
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
