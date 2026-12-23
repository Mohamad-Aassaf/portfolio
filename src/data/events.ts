import type { Text } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

/** A primeira foto é a principal; as outras aparecem menores, embaixo. */
export type EventItem = { title: Text; place?: string; description: Text; photos: Photo[] };

const photo = (name: string, width: number, height: number, en: string, pt: string): Photo => ({
  src: `/images/events/${name}.jpg`,
  width,
  height,
  alt: { en, pt },
});

export const events: EventItem[] = [
  {
    title: { en: "Geração Caldeira graduation", pt: "Formatura do Geração Caldeira" },
    place: "Instituto Caldeira, 2026",
    description: {
      en: "I received the Destaque do Dale recognition for the AI & Data track on stage.",
      pt: "Recebi no palco o Destaque do Dale da trilha de IA e Dados.",
    },
    photos: [
      photo("graduation", 1600, 1067, "Mohamad on stage holding the Destaque do Dale trophy, beside three people", "Mohamad no palco com o troféu Destaque do Dale, ao lado de três pessoas"),
    ],
  },
  {
    title: { en: "MOCITEC", pt: "MOCITEC" },
    place: "IFSul Charqueadas",
    description: {
      en: "Presentation of EduFinance, the project I built with Ygor Bitencourt.",
      pt: "Apresentação do EduFinance, projeto que fiz com Ygor Bitencourt.",
    },
    photos: [photo("mocitec", 1200, 1600, "EduFinance poster and laptop at the MOCITEC booth", "Banner do EduFinance e notebook no estande da MOCITEC")],
  },
  {
    title: { en: "Code@Night at SAP", pt: "Code@Night na SAP" },
    description: {
      en: "Programming marathon in a team with Nicolas and Ygor.",
      pt: "Maratona de programação em equipe com Nicolas e Ygor.",
    },
    photos: [photo("codenight-sap", 1409, 940, "Mohamad and two teammates behind a laptop at Code@Night", "Mohamad e dois colegas de equipe atrás de um notebook no Code@Night")],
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
    title: { en: "Semana Caldeira 2026", pt: "Semana Caldeira 2026" },
    place: "Instituto Caldeira",
    description: {
      en: "Talks on innovation, technology and finance.",
      pt: "Palestras sobre inovação, tecnologia e finanças.",
    },
    photos: [
      photo("semana-caldeira", 1200, 1600, "Audience at the youth arena of Semana Caldeira", "Público na Arena Jovem da Semana Caldeira"),
      photo("semana-caldeira-talk", 1200, 1600, "Talk on the main stage of Semana Caldeira", "Palestra no palco principal da Semana Caldeira"),
      photo("semana-caldeira-screen", 1200, 1600, "Screen with the Semana Caldeira 2026 logo", "Telão com a marca da Semana Caldeira 2026"),
    ],
  },
  {
    title: { en: "SaberTec", pt: "SaberTec" },
    description: {
      en: "Another presentation of EduFinance, with Ygor Bitencourt.",
      pt: "Mais uma apresentação do EduFinance, com Ygor Bitencourt.",
    },
    photos: [photo("sabertec", 828, 751, "Mohamad and two people beside the EduFinance poster", "Mohamad e duas pessoas ao lado do banner do EduFinance")],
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
  {
    title: { en: "Visit to Dell", pt: "Visita à Dell" },
    place: "Dell Technologies, Eldorado do Sul",
    description: {
      en: "A visit to the Dell campus with my class.",
      pt: "Visita ao campus da Dell com a minha turma.",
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
