import type { Text } from "@/lib/i18n";

export type SkillGroup = { title: Text; items: Text[] };

// Nomes de tecnologia não são traduzidos.
const same = (name: string): Text => ({ en: name, pt: name });

export const skills: SkillGroup[] = [
  {
    title: { en: "IT & Infrastructure", pt: "TI e Infraestrutura" },
    items: [
      { en: "Technical support", pt: "Suporte técnico" },
      { en: "Hardware diagnostics", pt: "Diagnóstico de hardware" },
      { en: "Networking", pt: "Redes" },
      same("Linux"),
      same("Docker"),
    ],
  },
  {
    title: { en: "Data & AI", pt: "Dados e IA" },
    items: [
      same("Python"),
      same("Pandas"),
      same("SQL"),
      same("PostgreSQL"),
      same("n8n"),
      same("LLMs"),
      { en: "Data analysis", pt: "Análise de dados" },
      { en: "Prompt engineering", pt: "Engenharia de prompts" },
      { en: "AI applications", pt: "Aplicações de IA" },
      { en: "Automation", pt: "Automação" },
    ],
  },
  {
    title: { en: "Software Development", pt: "Desenvolvimento de Software" },
    items: [
      ...["Java", "Spring Boot", "JavaScript", "TypeScript", "Node.js", "React", "FastAPI", "APIs", "Git"].map(same),
      { en: "Development environments", pt: "Ambientes de desenvolvimento" },
    ],
  },
  {
    title: { en: "Operations & Product", pt: "Operações e Produto" },
    items: [
      same("Shopify"),
      same("ERP"),
      { en: "Problem solving", pt: "Resolução de problemas" },
      { en: "Product thinking", pt: "Visão de produto" },
      { en: "Prototyping", pt: "Prototipação" },
      same("UX"),
    ],
  },
];
