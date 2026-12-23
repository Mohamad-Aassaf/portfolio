import type { Lang } from "@/lib/i18n";

const en = {
  meta: {
    title: "Mohamad Assaf | Software Developer, AI & Data",
    description:
      "Portfolio of Mohamad Assaf, a software developer building digital products with Java, Spring Boot, JavaScript and artificial intelligence.",
  },
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About",
    projects: "Projects",
    experience: "Experience",
    events: "Events",
    skills: "Skills",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skip: "Skip to content",
  },
  hero: {
    tagline: "Building ideas into reality.",
    roles: "Software Developer · AI & Data · Product Builder",
    intro:
      "I build digital products, explore emerging technologies, and transform ideas into practical solutions.",
    primary: "Explore my work",
    secondary: "Get in touch",
    scroll: "Scroll",
  },
  about: {
    photo: "Mohamad Assaf holding the Destaque do Dale trophy and the Geração Caldeira certificate",
    photoChallenge: "Mohamad Assaf at a table with a laptop during the Geração Caldeira challenge",
    title: "Curiosity drives innovation. Building makes it real.",
    paragraphs: [
      "I'm a software developer passionate about building digital products, exploring emerging technologies and turning complex problems into practical solutions.",
      "My interests span software engineering, data and product development. I enjoy working across the entire process, from understanding a problem to designing and building a solution.",
      "I have a genuine interest in artificial intelligence and prompt engineering. I like to understand how models respond, try different ways of giving them instructions and context, and bring that into products, like the AI tutor in EduFinance.",
      "I also enjoy project leadership and management, as well as infrastructure and networking.",
    ],
    highlights: [
      { title: "IFSul", text: "Technical education in Systems Development. Final project graded 10 out of 10." },
      { title: "Geração Caldeira 2026", text: "AI & Data track, first in my class. One of 200 people selected from more than 35,000 applicants." },
      { title: "Destaque do Dale", text: "Recognition given at the Geração Caldeira graduation to a student of the AI & Data track." },
      { title: "Professional experience", text: "Technology, technical support and digital operations." },
      { title: "Independent projects", text: "Software designed and built on my own initiative." },
    ],
  },
  projects: {
    title: "Featured projects",
    intro: "Products and experiments, from career opportunities and financial education to online games.",
    view: "View project",
    back: "All projects",
    next: "Next project",
    more: "More projects",
    code: "Code",
    live: "Live demo",
    technologies: "Technologies",
    highlights: "What it does",
    process: "How it was built",
    github: "View code on GitHub",
    demo: "Open live demo",
  },
  experience: {
    title: "Experience and journey",
    academic: "Academic path",
    professional: "Professional path",
  },
  events: {
    title: "Events",
    intro: "Competitions, fairs and talks I took part in.",
  },
  skills: {
    title: "Skills and technologies",
  },
  contact: {
    title: "Have an idea? Let's build something meaningful.",
    email: "Email",
    cv: "Download CV",
    cvNote: "PDF, in English",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent. Thank you, I'll reply by email.",
      failure: "Your message was not sent. Please try again or write directly to",
      unavailable: "The form is unavailable right now. Please write directly to",
      errors: {
        required: "Fill in this field.",
        email: "Enter a valid email, like name@example.com.",
        short: "Write at least 10 characters.",
        long: "This text is too long.",
      },
    },
  },
  footer: { top: "Back to top" },
  notFound: {
    title: "This page doesn't exist.",
    text: "The address may have changed or been typed incorrectly.",
    back: "Go to the home page",
  },
};

// O tipo vem do inglês: se faltar um texto em português, o TypeScript avisa.
export type Dictionary = typeof en;

const pt: Dictionary = {
  meta: {
    title: "Mohamad Assaf | Desenvolvedor de Software, IA e Dados",
    description:
      "Portfólio de Mohamad Assaf, desenvolvedor de software que cria produtos digitais com Java, Spring Boot, JavaScript e inteligência artificial.",
  },
  nav: {
    label: "Navegação principal",
    home: "Início",
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    events: "Eventos",
    skills: "Habilidades",
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
    skip: "Pular para o conteúdo",
  },
  hero: {
    tagline: "Transformando ideias em realidade.",
    roles: "Desenvolvedor de Software · IA e Dados · Criador de Produtos",
    intro:
      "Crio produtos digitais, exploro tecnologias emergentes e transformo ideias em soluções práticas.",
    primary: "Ver meus projetos",
    secondary: "Entrar em contato",
    scroll: "Role",
  },
  about: {
    photo: "Mohamad Assaf com o troféu Destaque do Dale e o certificado do Geração Caldeira",
    photoChallenge: "Mohamad Assaf à mesa com um notebook durante o Desafio GC",
    title: "A curiosidade move a inovação. Construir a torna real.",
    paragraphs: [
      "Sou um desenvolvedor de software apaixonado por criar produtos digitais, explorar tecnologias emergentes e transformar problemas complexos em soluções práticas.",
      "Meus interesses passam por engenharia de software, dados e desenvolvimento de produtos. Gosto de participar do processo inteiro, de entender o problema a projetar e construir a solução.",
      "Tenho um interesse real por inteligência artificial e engenharia de prompts. Gosto de entender como os modelos respondem, testar formas diferentes de dar instruções e contexto, e levar isso para produtos, como o tutor de IA do EduFinance.",
      "Também gosto de liderança e gestão de projetos, além de infraestrutura e redes.",
    ],
    highlights: [
      { title: "IFSul", text: "Formação técnica em Desenvolvimento de Sistemas. Trabalho de conclusão com nota 10." },
      { title: "Geração Caldeira 2026", text: "Trilha de IA e Dados, 1º lugar da turma. Um dos 200 selecionados entre mais de 35 mil inscritos." },
      { title: "Destaque do Dale", text: "Reconhecimento da trilha de IA e Dados, entregue na formatura do Geração Caldeira." },
      { title: "Experiência profissional", text: "Tecnologia, suporte técnico e operações digitais." },
      { title: "Projetos independentes", text: "Software projetado e construído por iniciativa própria." },
    ],
  },
  projects: {
    title: "Projetos em destaque",
    intro: "Produtos e experimentos, de oportunidades de carreira e educação financeira a jogos online.",
    view: "Ver projeto",
    back: "Todos os projetos",
    next: "Próximo projeto",
    more: "Mais projetos",
    code: "Código",
    live: "Demonstração",
    technologies: "Tecnologias",
    highlights: "O que ele faz",
    process: "Como foi construído",
    github: "Ver código no GitHub",
    demo: "Abrir demonstração",
  },
  experience: {
    title: "Experiência e trajetória",
    academic: "Carreira acadêmica",
    professional: "Carreira profissional",
  },
  events: {
    title: "Participação em eventos",
    intro: "Competições, feiras e palestras de que participei.",
  },
  skills: {
    title: "Habilidades e tecnologias",
  },
  contact: {
    title: "Tem uma ideia? Vamos construir algo que faça diferença.",
    email: "E-mail",
    cv: "Baixar currículo",
    cvNote: "PDF, em inglês",
    form: {
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      send: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada. Obrigado, vou responder por e-mail.",
      failure: "Sua mensagem não foi enviada. Tente de novo ou escreva direto para",
      unavailable: "O formulário está indisponível agora. Escreva direto para",
      errors: {
        required: "Preencha este campo.",
        email: "Informe um e-mail válido, como nome@exemplo.com.",
        short: "Escreva pelo menos 10 caracteres.",
        long: "Este texto está longo demais.",
      },
    },
  },
  footer: { top: "Voltar ao topo" },
  notFound: {
    title: "Esta página não existe.",
    text: "O endereço pode ter mudado ou sido digitado errado.",
    back: "Ir para a página inicial",
  },
};

export const dictionary: Record<Lang, Dictionary> = { en, pt };
