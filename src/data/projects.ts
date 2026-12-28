// COMO ADICIONAR UM PROJETO:
// 1. Copie um dos objetos abaixo e cole no array `en` e `pt` de `projectsByLang`.
// 2. Preencha os campos (slug unico, resumo curto, seu papel, ano, stack, destaques).
// 3. `repoUrl` / `liveUrl` / `image` sao opcionais — se vazios, o botao nao aparece.
// 4. Marque `featured: true` para destacar o card.
// Imagens: coloque em `public/projects/` e use "/projects/nome.png".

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
      slug: "automacao-dados-agentes-ia",
      title: "Operational Automation, Data & AI Agents",
      summary:
        "Python and SQL automation combined with governed AI agent orchestration to reduce manual work, structure data, and support critical operations.",
      role: "Development & Architecture",
      year: "2026",
      stack: ["Python", "SQL", "Automation", "AI Agents"],
      status: "em-andamento",
      featured: true,
    },
    {
      slug: "glpi-guarucoop",
      title: "Corporate GLPI System — Guarucoop",
      summary:
        "Development, configuration, and company-wide rollout of GLPI: IT service desk (ITSM), IT asset inventory, L3 support workflows, knowledge base, and user training.",
      role: "Implementation & L3 Support",
      year: "2023–2025",
      stack: ["GLPI", "ITSM", "Windows Server", "Linux"],
      status: "concluido",
    },
  ],
  pt: [
    {
      slug: "automacao-dados-agentes-ia",
      title: "Automação Operacional, Dados & Agentes de IA",
      summary:
        "Automações em Python e SQL e orquestração de agentes de IA com governança para reduzir trabalho manual, estruturar dados e apoiar operações críticas.",
      role: "Desenvolvimento e arquitetura",
      year: "2026",
      stack: ["Python", "SQL", "Automação", "Agentes de IA"],
      status: "em-andamento",
      featured: true,
    },
    {
      slug: "glpi-guarucoop",
      title: "Sistema GLPI Corporativo — Guarucoop",
      summary:
        "Desenvolvimento, configuração e aplicação do GLPI para todo o quadro de funcionários: chamados (ITSM), inventário de ativos, fluxos de atendimento N3, base de conhecimento e capacitação dos usuários.",
      role: "Implantação e suporte N3",
      year: "2023–2025",
      stack: ["GLPI", "ITSM", "Windows Server", "Linux"],
      status: "concluido",
    },
  ],
};

export const projects = projectsByLang.en;
