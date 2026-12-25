import type { Text } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

type Logo = { name: string; src: string; width: number; height: number; className: string };

export type Experience = {
  period: Text;
  title: Text;
  place: Text;
  description?: Text;
  logos?: Logo[];
  photos?: Photo[];
};

const logos = {
  ifsul: { name: "IFSul", src: "/images/logos/ifsul.png", width: 723, height: 200, className: "h-11 w-auto" },
  geracaoCaldeira: { name: "Geração Caldeira", src: "/images/logos/geracao-caldeira.svg", width: 1506, height: 745, className: "h-16 w-auto" },
  institutoCaldeira: { name: "Instituto Caldeira", src: "/images/logos/instituto-caldeira.png", width: 254, height: 240, className: "h-16 w-auto" },
  unisinos: { name: "Unisinos", src: "/images/logos/unisinos.svg", width: 126, height: 33, className: "h-11 w-auto" },
  teamlogic: { name: "TeamLogic IT", src: "/images/logos/teamlogic-it.png", width: 200, height: 200, className: "size-16 rounded-xl" },
  // Fundo branco porque as letras são pretas.
  teamlogicFull: { name: "TeamLogic IT, Your Technology Advisor", src: "/images/logos/teamlogic-it-full.png", width: 860, height: 245, className: "h-16 w-auto rounded-xl bg-white p-2.5" },
  tere: { name: "Terê", src: "/images/logos/tere.png", width: 81, height: 49, className: "h-10 w-auto" },
} satisfies Record<string, Logo>;

// Nas duas listas, do mais recente para o mais antigo.
export const academic: Experience[] = [
  {
    period: { en: "Starting in 2027", pt: "A partir de 2027" },
    title: { en: "Bachelor's degree in Computer Science", pt: "Bacharelado em Ciência da Computação" },
    place: { en: "Unisinos, São Leopoldo campus", pt: "Unisinos, campus São Leopoldo" },
    description: {
      en: "I will study with a scholarship granted by Instituto Caldeira and Unisinos in recognition of my dedication and motivation.",
      pt: "Vou estudar com uma bolsa concedida pelo Instituto Caldeira e pela Unisinos, em reconhecimento à minha dedicação e motivação.",
    },
    logos: [logos.unisinos],
  },
  {
    period: { en: "April 2023 to December 2026", pt: "Abril de 2023 a dezembro de 2026" },
    title: { en: "Technical education in Systems Development", pt: "Formação técnica em Desenvolvimento de Sistemas" },
    place: { en: "IFSul, Sapucaia do Sul campus", pt: "IFSul, câmpus Sapucaia do Sul" },
    description: {
      en: "Technical course integrated with high school. EduFinance, built with Ygor Bitencourt, was my final project and received the top grade, 10 out of 10. I also took part in programming marathons such as Code@Night and IFCode.",
      pt: "Curso técnico integrado ao ensino médio, com o EduFinance, feito em dupla com Ygor Bitencourt, como trabalho de conclusão aprovado com nota 10. Também participei de maratonas de programação, como Code@Night e IFCode.",
    },
    logos: [logos.ifsul],
  },
];

export const professional: Experience[] = [
  {
    period: { en: "Starting in January 2027", pt: "A partir de janeiro de 2027" },
    title: { en: "IT Support Intern", pt: "IT Support Intern" },
    place: { en: "TeamLogic IT · DTX Aerospace, Porto Alegre, Brazil", pt: "TeamLogic IT · DTX Aerospace, Porto Alegre, Brasil" },
    description: {
      en: "I will work with IT infrastructure and customer support.",
      pt: "Vou atuar com infraestrutura de TI e suporte ao cliente.",
    },
    logos: [logos.teamlogic, logos.teamlogicFull],
  },
  {
    period: { en: "August to December 2026", pt: "Agosto a dezembro de 2026" },
    title: { en: "AI & Data", pt: "IA e Dados" },
    place: { en: "Geração Caldeira, Instituto Caldeira", pt: "Geração Caldeira, Instituto Caldeira" },
    description: {
      en: "One of 200 people selected from more than 35,000 applicants. I finished first in my class, received the Destaque do Dale recognition at graduation, and reached the Top 4 of the final challenge with my team, working on the Fruki project.",
      pt: "Um dos 200 selecionados entre mais de 35 mil inscritos. Terminei em 1º lugar da turma, recebi o Destaque do Dale na formatura e cheguei ao Top 4 do desafio final com meu grupo, no projeto da Fruki.",
    },
    logos: [logos.geracaoCaldeira, logos.institutoCaldeira],
    photos: [
      { src: "/images/journey/class.jpg", width: 1600, height: 1200, alt: { en: "AI & Data class of Geração Caldeira 2026", pt: "Turma de IA e Dados do Geração Caldeira 2026" } },
      { src: "/images/journey/instituto-caldeira.jpg", width: 1200, height: 1600, alt: { en: "Inside Instituto Caldeira", pt: "Interior do Instituto Caldeira" } },
    ],
  },
  {
    period: { en: "Ongoing", pt: "Em andamento" },
    title: { en: "Independent product development", pt: "Desenvolvimento independente de produtos" },
    place: { en: "Personal projects", pt: "Projetos pessoais" },
    description: {
      en: "Designing and building my own software, from the first idea to a version people can use, such as Truco River, which is online.",
      pt: "Projeto e construo meus próprios softwares, da primeira ideia a uma versão que as pessoas possam usar, como o Truco River, que está no ar.",
    },
  },
  {
    period: { en: "March to June 2026", pt: "Março a junho de 2026" },
    title: { en: "Customer service and e-commerce operations", pt: "Atendimento e operações de e-commerce" },
    place: { en: "Terê, remote", pt: "Terê, remoto" },
    description: {
      en: "Customer support across several channels, store operations with Shopify and ERP, and AI automation for day-to-day processes.",
      pt: "Atendimento em vários canais, operação da loja com Shopify e ERP, e automação com IA nos processos do dia a dia.",
    },
    logos: [logos.tere],
  },
  {
    period: { en: "May to October 2025", pt: "Maio a outubro de 2025" },
    title: { en: "Technical support intern", pt: "Estagiário de suporte técnico" },
    place: { en: "IFSul, Sapucaia do Sul campus", pt: "IFSul, câmpus Sapucaia do Sul" },
    description: {
      en: "Computer and network maintenance, hardware diagnostics, and direct support to teachers and students.",
      pt: "Manutenção de computadores e rede, diagnóstico de hardware e atendimento direto a professores e alunos.",
    },
    logos: [logos.ifsul],
    photos: [
      { src: "/images/journey/ifsul-lab.jpg", width: 1600, height: 1200, alt: { en: "Computer lab at IFSul", pt: "Laboratório de informática do IFSul" } },
      { src: "/images/journey/ifsul-hardware.jpg", width: 900, height: 1600, alt: { en: "Open computer during maintenance", pt: "Computador aberto durante a manutenção" } },
    ],
  },
];
