import type { Text } from "@/lib/i18n";

export type SkillGroup = { title: Text; items: Text[] };

// Nomes de tecnologia não são traduzidos.
const same = (name: string): Text => ({ en: name, pt: name });

export const skills: SkillGroup[] = [
  {
    title: { en: "Software Development", pt: "Desenvolvimento de Software" },
    items: ["Java", "Spring Boot", "JavaScript", "TypeScript", "Node.js", "React", "SQL", "APIs"].map(same),
  },
  {
    title: { en: "AI & Data", pt: "IA e Dados" },
    items: [
      same("Python"),
      same("Pandas"),
      same("FastAPI"),
      same("LLMs"),
      same("n8n"),
      { en: "Prompt engineering", pt: "Engenharia de prompts" },
      { en: "AI applications", pt: "Aplicações de IA" },
      { en: "Data analysis", pt: "Análise de dados" },
      { en: "Automation", pt: "Automação" },
    ],
  },
  {
    title: { en: "Product Development", pt: "Desenvolvimento de Produto" },
    items: [
      { en: "Prototyping", pt: "Prototipação" },
      same("UX"),
      { en: "Product thinking", pt: "Visão de produto" },
      { en: "Problem solving", pt: "Resolução de problemas" },
    ],
  },
  {
    title: { en: "Tools & Infrastructure", pt: "Ferramentas e Infraestrutura" },
    items: [
      same("Git"),
      same("Docker"),
      same("PostgreSQL"),
      same("Linux"),
      { en: "Networking", pt: "Redes" },
      { en: "Development environments", pt: "Ambientes de desenvolvimento" },
    ],
  },
];
