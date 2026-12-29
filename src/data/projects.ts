// Projetos sanitizados (100% neutro PF/Dev — sem nomes internos, portas, IPs ou negócios privados).

import type { Locale } from "@/components/LanguageProvider";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  highlights?: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  status: "concluido" | "em-andamento";
  featured?: boolean;
};

export const projectsByLang: Record<Locale, Project[]> = {
  en: [
    {
      slug: "zero-leak-rbac-gateway",
      title: "Zero-Leak Access Gateway & Multi-Tenant RBAC",
      summary:
        "Full-stack login gateway with zero pre-auth metadata exposure, granular RBAC, scrypt/JWT sessions, Origin CSRF validation, rate-limiting (429), strict HTTP security headers, audit logging, and automated E2E tests.",
      role: "Architecture & Full-Stack Security",
      year: "2026",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "JWT", "AppSec"],
      status: "concluido",
      featured: true,
    },
    {
      slug: "gerenciador-pf-template",
      title: "Offline-First Personal Finance Template",
      summary:
        "Local-only Flask, Waitress, and SQLite finance manager template with external vault isolation, PBKDF2-HMAC-SHA256 authentication, CSRF/rate-limit protection, SHA-256 deduplicated OFX/CSV importer, and an audited read-only summary API for AI agents.",
      role: "Architecture & Full-Stack Development",
      year: "2026",
      stack: ["Python", "Flask", "SQLite", "Waitress", "Security"],
      repoUrl: "https://github.com/viniciusfmariano/gerenciador-pf-template",
      status: "concluido",
      featured: true,
    },
    {
      slug: "automacao-dados-agentes-ia",
      title: "Operational Automation, CLI AI Agents & LLM FinOps",
      summary:
        "Multi-agent orchestration via AI CLI (Copilot) paired with Python and SQL automation, prompt-cache optimization, token telemetry/FinOps, automated PII/secret redaction scanners, and GDPR/LGPD human-in-the-loop governance.",
      role: "AI Engineering & Governance",
      year: "2026",
      stack: ["Python", "SQL", "AI CLI", "Copilot", "GDPR/LGPD"],
      status: "em-andamento",
      featured: true,
    },
    {
      slug: "automated-media-cv-pipeline",
      title: "Automated Media & Computer Vision Pipeline",
      summary:
        "Modular Python processing engine using OpenCV, Pillow, NumPy, and FFmpeg for smart face-free video cropping, digital watermarking with anti-AI media protection, and localized caption workflows (BR/EU/US).",
      role: "Backend & Computer Vision Engineering",
      year: "2026",
      stack: ["Python", "OpenCV", "Pillow", "NumPy", "FFmpeg"],
      status: "concluido",
    },
    {
      slug: "glpi-guarucoop",
      title: "Corporate GLPI System — Guarucoop",
      summary:
        "Development, configuration, and company-wide rollout of GLPI: IT service desk (ITSM), IT asset inventory, L3 support workflows, knowledge base, and user training.",
      role: "Implementation & L3 Support",
      year: "2023–2025",
      stack: ["GLPI", "ITSM", "Windows Server", "Linux", "Zabbix", "Grafana"],
      status: "concluido",
    },
  ],
  pt: [
    {
      slug: "zero-leak-rbac-gateway",
      title: "Portal Zero-Leak & Arquitetura RBAC Multi-Tenant",
      summary:
        "Portão de login full-stack sem exposição de metadados antes da autenticação, RBAC granular, sessões scrypt/JWT, validação CSRF via Origin, rate-limiting (429), cabeçalhos HTTP estritos, auditoria e testes E2E automatizados.",
      role: "Arquitetura e Segurança Full-Stack",
      year: "2026",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "JWT", "AppSec"],
      status: "concluido",
      featured: true,
    },
    {
      slug: "gerenciador-pf-template",
      title: "Template de Gerenciador Financeiro Offline-First",
      summary:
        "Aplicação web local em Flask, Waitress e SQLite com cofre externo isolado, autenticação PBKDF2-HMAC-SHA256, proteção CSRF/rate-limit, importador OFX/CSV com deduplicação SHA-256 e endpoint auditado somente leitura para agentes de IA.",
      role: "Arquitetura e desenvolvimento full-stack",
      year: "2026",
      stack: ["Python", "Flask", "SQLite", "Waitress", "Segurança"],
      repoUrl: "https://github.com/viniciusfmariano/gerenciador-pf-template",
      status: "concluido",
      featured: true,
    },
    {
      slug: "automacao-dados-agentes-ia",
      title: "Automação Operacional, Agentes (CLI) & FinOps LLM",
      summary:
        "Orquestração multiagente via AI CLI (Copilot) integrada a automações Python e SQL, otimização de cache de prompts, telemetria de tokens (FinOps), scanners de redação PII/segredos e governança human-in-the-loop (LGPD & GDPR).",
      role: "Engenharia de IA e Governança",
      year: "2026",
      stack: ["Python", "SQL", "AI CLI", "Copilot", "LGPD/GDPR"],
      status: "em-andamento",
      featured: true,
    },
    {
      slug: "automated-media-cv-pipeline",
      title: "Pipeline Automatizado de Mídia & Visão Computacional",
      summary:
        "Motor modular em Python (OpenCV, Pillow, NumPy e FFmpeg) para recorte inteligente de vídeo sem exposição facial, marca d'água digital com proteção anti-IA e geração de legendas regionalizadas (BR/EU/US).",
      role: "Backend e Visão Computacional",
      year: "2026",
      stack: ["Python", "OpenCV", "Pillow", "NumPy", "FFmpeg"],
      status: "concluido",
    },
    {
      slug: "glpi-guarucoop",
      title: "Sistema GLPI Corporativo — Guarucoop",
      summary:
        "Desenvolvimento, configuração e aplicação do GLPI para todo o quadro de funcionários: chamados (ITSM), inventário de ativos, fluxos de atendimento N3, base de conhecimento e capacitação dos usuários.",
      role: "Implantação e suporte N3",
      year: "2023–2025",
      stack: ["GLPI", "ITSM", "Windows Server", "Linux", "Zabbix", "Grafana"],
      status: "concluido",
    },
  ],
};

export const projects = projectsByLang.en;
