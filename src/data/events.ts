import type { Text } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

/** A primeira foto aparece na página; as outras, ao ampliar. */
export type EventItem = { title: Text; place?: string; description: Text; photos: Photo[] };

const photo = (name: string, width: number, height: number, en: string, pt: string): Photo => ({
  src: `/images/events/${name}.jpg`,
  width,
  height,
  alt: { en, pt },
});

/** Destaque no topo da seção. */
export const highlight = {
  title: { en: "Geração Caldeira 2026, AI & Data", pt: "Geração Caldeira 2026, IA e Dados" },
  place: "Instituto Caldeira",
  description: {
    en: "One of 200 people selected from more than 35,000 applicants for a program with practical challenges in Python, SQL, APIs and automation.",
    pt: "Um dos 200 selecionados entre mais de 35 mil inscritos, em uma formação com desafios práticos de Python, SQL, APIs e automação.",
  },
  awards: [
    {
      title: { en: "First place in my class", pt: "Primeiro lugar da turma" },
      text: { en: "AI & Data track.", pt: "Trilha de IA e Dados." },
    },
    {
      title: { en: "Destaque do Dale", pt: "Destaque do Dale" },
      text: { en: "Recognition for the AI & Data track, received on stage at graduation.", pt: "Reconhecimento da trilha de IA e Dados, recebido no palco da formatura." },
    },
  ],
  photos: [
    photo("graduation", 1600, 1067, "Mohamad on stage holding the Destaque do Dale trophy, beside three people", "Mohamad no palco com o troféu Destaque do Dale, ao lado de três pessoas"),
    { src: "/images/journey/awards.jpg", width: 1200, height: 1600, alt: { en: "First place and Destaque do Dale 2026 trophies", pt: "Troféus de 1º lugar e do Destaque do Dale 2026" } },
    { src: "/images/journey/class.jpg", width: 1600, height: 1200, alt: { en: "AI & Data class of Geração Caldeira 2026", pt: "Turma de IA e Dados do Geração Caldeira 2026" } },
  ] as Photo[],
};

/** Entregas práticas e participação ativa. */
export const events: EventItem[] = [
  {
    title: { en: "Geração Caldeira challenge, Top 4", pt: "Desafio GC, Top 4" },
    place: "Fruki Bebidas",
    description: {
      en: "In a team of five, we built the recommendation engine MVP, pitched it to an executive panel and finished among the four finalists. We then presented the project again in front of all the other teams and companies.",
      pt: "Em um grupo de cinco, construímos o MVP do motor de recomendação, apresentamos para uma banca executiva e ficamos entre os quatro finalistas. Depois, reapresentamos o projeto na frente de todas as outras equipes e empresas.",
    },
    photos: [
      { src: "/images/projects/fruki-team.jpg", width: 2000, height: 1333, alt: { en: "Mohamad and the team around a table during the Geração Caldeira challenge", pt: "Mohamad e a equipe em volta de uma mesa durante o Desafio GC" } },
    ],
  },
  {
    title: { en: "Code@Night at SAP", pt: "Code@Night na SAP" },
    place: "SAP Labs Latin America, Tecnosinos, São Leopoldo",
    description: {
      en: "Programming marathon organized by Unisinos with SAP. I solved programming challenges in a team with Nicolas and Ygor.",
      pt: "Maratona de programação da Unisinos com a SAP. Resolvi desafios de programação em equipe com Nicolas e Ygor.",
    },
    photos: [photo("codenight-sap", 1409, 940, "Mohamad and two teammates behind a laptop at Code@Night", "Mohamad e dois colegas de equipe atrás de um notebook no Code@Night")],
  },
  {
    title: { en: "EduFinance at MOCITEC and SaberTec", pt: "EduFinance na MOCITEC e na SaberTec" },
    description: {
      en: "Presentation of the project I built with Ygor Bitencourt. MOCITEC took place at IFSul Charqueadas.",
      pt: "Apresentação do projeto que fiz com Ygor Bitencourt. A MOCITEC foi no IFSul Charqueadas.",
    },
    photos: [
      photo("mocitec", 1200, 1600, "EduFinance poster and laptop at the MOCITEC booth", "Banner do EduFinance e notebook no estande da MOCITEC"),
      photo("sabertec", 828, 751, "Mohamad and two people beside the EduFinance poster at SaberTec", "Mohamad e duas pessoas ao lado do banner do EduFinance na SaberTec"),
    ],
  },
  {
    title: { en: "Code@Night at ADP", pt: "Code@Night na ADP" },
    place: "ADP Brazil Labs",
    description: {
      en: "This time I took part as a member of the organization.",
      pt: "Desta vez, participei da organização do evento.",
    },
    photos: [
      photo("codenight-adp", 1200, 1600, "Mohamad and another person in Code@Night shirts in front of the ADP Brazil Labs panel", "Mohamad e outra pessoa com camisetas do Code@Night em frente ao painel da ADP Brazil Labs"),
      photo("codenight-adp-team", 1200, 1600, "Printed group photo from Code@Night at ADP", "Foto impressa do grupo no Code@Night na ADP"),
    ],
  },
  {
    title: { en: "Innovation Camp", pt: "Innovation Camp" },
    place: "Semana Caldeira 2026",
    description: {
      en: "A small project developed in four hours.",
      pt: "Um miniprojeto desenvolvido em quatro horas.",
    },
    photos: [photo("innovation-camp", 1200, 1600, "Speaker presenting the Innovation Camp", "Palestrante apresentando o Innovation Camp")],
  },
];

/** Lista curta: palestras e visitas. */
export const otherEvents: EventItem[] = [
  {
    title: { en: "Semana Caldeira 2026", pt: "Semana Caldeira 2026" },
    place: "Instituto Caldeira, Porto Alegre",
    description: {
      en: "Fifth edition of the innovation event held by Instituto Caldeira, from September 21 to 25, with the theme “Inovar é Saber Ver” (to innovate is to know how to see). It brought together around 300 speakers and more than 130 panels on business, technology, artificial intelligence, education and leadership. I attended talks on innovation, technology and finance, and took part in the Innovation Camp.",
      pt: "Quinta edição do evento de inovação do Instituto Caldeira, de 21 a 25 de setembro, com o tema “Inovar é Saber Ver”. Reuniu cerca de 300 palestrantes e mais de 130 painéis sobre negócios, tecnologia, inteligência artificial, educação e liderança. Acompanhei palestras de inovação, tecnologia e finanças e participei do Innovation Camp.",
    },
    photos: [
      photo("semana-caldeira", 1200, 1600, "Audience at the youth arena of Semana Caldeira", "Público na Arena Jovem da Semana Caldeira"),
      photo("semana-caldeira-talk", 1200, 1600, "Talk on the main stage of Semana Caldeira", "Palestra no palco principal da Semana Caldeira"),
      photo("semana-caldeira-screen", 1200, 1600, "Screen with the Semana Caldeira 2026 logo", "Telão com a marca da Semana Caldeira 2026"),
    ],
  },
  {
    title: { en: "GC Impulsa 2026", pt: "GC Impulsa 2026" },
    place: "Comunidade Alumni, Geração Caldeira",
    description: {
      en: "Program for Geração Caldeira alumni who created companies and projects that are growing. The winner receives prizes to boost their project. I attended the final as a spectator.",
      pt: "Programa para ex-alunos do Geração Caldeira que criaram empresas e projetos em crescimento. O vencedor ganha prêmios para impulsionar o seu projeto. Assisti à final.",
    },
    photos: [photo("gc-impulsa", 1200, 1600, "Room with chairs and a screen showing Comunidade Alumni, GC Impulsa 2026", "Sala com cadeiras e uma tela com a marca Comunidade Alumni, GC Impulsa 2026")],
  },
  {
    title: { en: "Banrieduca talk", pt: "Palestra do Banrieduca" },
    place: "Instituto Caldeira, Porto Alegre",
    description: {
      en: "Talk on financial education by Banrisul's program, including how to recognize Pix (instant payment) scams.",
      pt: "Palestra de educação financeira do programa do Banrisul, incluindo como reconhecer golpes de Pix.",
    },
    photos: [
      photo("banrieduca", 1200, 1600, "Two speakers and a slide about types of Pix scams", "Dois palestrantes e um slide sobre tipos de golpes de Pix"),
      photo("banrieduca-closing", 1200, 1600, "Closing slide of the Banrieduca talk", "Slide de encerramento da palestra do Banrieduca"),
    ],
  },
  {
    title: { en: "Visit to Dell", pt: "Visita à Dell" },
    place: "Dell Technologies, Eldorado do Sul",
    description: {
      en: "IFSul took my class to visit the Dell campus.",
      pt: "O IFSul levou a minha turma para conhecer o campus da Dell.",
    },
    photos: [
      photo("dell", 1200, 1400, "Class gathered in front of the Dell Technologies building", "Turma reunida em frente ao prédio da Dell Technologies"),
      photo("dell-sign", 550, 1190, "Dell Technologies sign at the Eldorado do Sul campus", "Placa da Dell Technologies no campus de Eldorado do Sul"),
    ],
  },
  {
    title: { en: "NTT Data talk", pt: "Palestra da NTT Data" },
    place: "Unisinos São Leopoldo",
    description: {
      en: "Talk on infrastructure and artificial intelligence.",
      pt: "Palestra sobre infraestrutura e inteligência artificial.",
    },
    photos: [photo("ntt-data", 900, 750, "Room of the NTT Data talk at Unisinos", "Sala da palestra da NTT Data na Unisinos")],
  },
  {
    title: { en: "#TechEmMassa", pt: "#TechEmMassa" },
    place: "Residência Full Stack 5.0",
    description: {
      en: "Meeting of the program run by Instituto Eldorado in partnership with Petrobras.",
      pt: "Encontro do programa realizado pelo Instituto Eldorado em parceria com a Petrobras.",
    },
    photos: [photo("tech-em-massa", 1200, 1600, "Stage with the Residência Full Stack 5.0 banner", "Palco com o banner da Residência Full Stack 5.0")],
  },
  {
    title: { en: "Academic Week 2026", pt: "Semana Acadêmica 2026" },
    place: "IFSul Sapucaia do Sul",
    description: {
      en: "Academic week of the technical course in Systems Development.",
      pt: "Semana acadêmica do curso técnico em Desenvolvimento de Sistemas.",
    },
    photos: [photo("semana-academica", 1200, 1600, "Auditorium stage with the Academic Week 2026 projection", "Palco do auditório com a projeção da Semana Acadêmica 2026")],
  },
];
