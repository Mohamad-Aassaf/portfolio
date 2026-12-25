import type { Text } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

export type Project = {
  slug: string;
  title: Text;
  category: Text;
  description: Text;
  /** Texto simples para nomes próprios; { en, pt } para termos traduzíveis. */
  technologies: (string | Text)[];
  /** Com `github`, o título vira link para o repositório. */
  highlights: { title: Text; text: Text; github?: string }[];
  process: Text[];
  /** Aviso curto no fim da página, quando precisar. */
  note?: Text;
  /** Preencha só com endereços públicos: o botão aparece sozinho. */
  github?: string;
  demo?: string;
  /** Sem cartão grande na home: entra na lista curta, com link para a página. */
  compact?: boolean;
  /** Com quem o projeto foi feito, quando foi em grupo. */
  team?: Text;
  /** Telas em public/images/projects. A primeira é a capa. */
  screenshots: Photo[];
  /** Vídeo em public/videos, no lugar da primeira tela, que vira a imagem de espera. */
  video?: string;
  /** Foto da equipe, na página do projeto. */
  teamPhoto?: Photo;
};

export const projects: Project[] = [
  {
    slug: "edufinance",
    title: { en: "EduFinance", pt: "EduFinance" },
    category: {
      en: "Fintech / Education / Artificial Intelligence",
      pt: "Fintech / Educação / Inteligência Artificial",
    },
    description: {
      en: "A gamified financial education platform designed to make financial literacy more accessible through interactive learning paths, virtual simulations, gamification, and AI-assisted learning.",
      pt: "Uma plataforma gamificada de educação financeira, feita para tornar o tema mais acessível com trilhas interativas, simulações virtuais, gamificação e aprendizado assistido por IA.",
    },
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "Ollama"],
    github: "https://github.com/Mohamad-Aassaf/EduFinance",
    team: {
      en: "Built in a pair with Ygor Bitencourt. Advisor: Mateus Raeder. Co-advisor: Roberto Bokowski.",
      pt: "Feito em dupla com Ygor Bitencourt. Orientador: Mateus Raeder. Coorientador: Roberto Bokowski.",
    },
    screenshots: [
      { src: "/images/projects/edufinance.webp", width: 2560, height: 1440, alt: { en: "EduFinance sign-in screen", pt: "Tela de entrada do EduFinance" } },
    ],
    highlights: [
      {
        title: { en: "Learning path", pt: "Trilha de aprendizado" },
        text: {
          en: "Short lessons followed by quizzes. Correct answers earn XP, levels and badges.",
          pt: "Aulas curtas seguidas de quizzes. As respostas certas rendem XP, níveis e medalhas.",
        },
      },
      {
        title: { en: "Safe simulations", pt: "Simulações sem risco" },
        text: {
          en: "A compound interest simulator with Central Bank rates, and a market with stocks, funds and crypto, all with virtual money.",
          pt: "Um simulador de juros compostos com taxas do Banco Central e um mercado com ações, fundos e criptomoedas, tudo com dinheiro virtual.",
        },
      },
      {
        title: { en: "FinBot", pt: "FinBot" },
        text: {
          en: "An AI tutor that answers questions, explains any element on screen and asks for a reason before a sale.",
          pt: "Um tutor de IA que tira dúvidas, explica qualquer elemento da tela e pergunta o motivo antes de uma venda.",
        },
      },
      {
        title: { en: "Rankings and groups", pt: "Rankings e grupos" },
        text: {
          en: "Rankings by country, state and city, plus invitation groups to learn together.",
          pt: "Rankings por país, estado e cidade, além de grupos com convite para aprender junto.",
        },
      },
    ],
    process: [
      {
        en: "EduFinance was a two-person final course project at IFSul, aimed at young people and beginners in investing. It received the top grade, 10 out of 10, and was presented at the MOCITEC fair.",
        pt: "O EduFinance foi um trabalho de conclusão de curso feito em dupla no IFSul, voltado a jovens e iniciantes em investimentos. Foi aprovado com nota 10 e apresentado na feira MOCITEC.",
      },
      {
        en: "The React interface talks to a Spring Boot REST API protected with Spring Security and JWT. Data is stored in PostgreSQL through JPA.",
        pt: "A interface em React conversa com uma API REST em Spring Boot, protegida com Spring Security e JWT. Os dados ficam no PostgreSQL, com acesso por JPA.",
      },
      {
        en: "Docker Compose starts the database, API and interface together, and FinBot runs on local language models with Ollama.",
        pt: "O Docker Compose sobe banco, API e interface juntos, e o FinBot usa modelos de linguagem locais, com o Ollama.",
      },
    ],
  },
  {
    slug: "impulsa",
    title: { en: "ImPulsa", pt: "ImPulsa" },
    category: { en: "Data / Automation / Education", pt: "Dados / Automação / Educação" },
    description: {
      en: "A platform that brings together jobs, courses, programs and projects for students of the IFSul technical course in Systems Development.",
      pt: "Uma plataforma que reúne vagas, cursos, programas e projetos para estudantes do Técnico em Desenvolvimento de Sistemas do IFSul.",
    },
    technologies: ["n8n", "JavaScript", "Python", "Docker", "React", "Supabase"],
    github: "https://github.com/gimenezb4tze/Desafio_final_IA",
    demo: "https://desafio-final-ia.vercel.app/#inicio",
    team: {
      en: "Group project with Nick Gimenez, Bryan Darvel Cavalheiro, Helena Damaceno, Samuel and Manuela. I worked on the data ingestion.",
      pt: "Projeto em grupo com Nick Gimenez, Bryan Darvel Cavalheiro, Helena Damaceno, Samuel e Manuela. Fiquei com a ingestão de dados.",
    },
    screenshots: [
      { src: "/images/projects/impulsa.webp", width: 1901, height: 946, alt: { en: "ImPulsa home screen", pt: "Tela inicial do ImPulsa" } },
    ],
    highlights: [
      {
        title: { en: "Opportunities in one place", pt: "Oportunidades em um só lugar" },
        text: {
          en: "Jobs, courses, programs and teaching projects in a single catalogue, with filters and saved items.",
          pt: "Vagas, cursos, programas e projetos de ensino em um só catálogo, com filtros e itens salvos.",
        },
      },
      {
        title: { en: "Suggestions by profile", pt: "Indicações pelo perfil" },
        text: {
          en: "Recommendations change when the student edits their skills and interests.",
          pt: "As recomendações mudam quando o estudante edita suas habilidades e interesses.",
        },
      },
      {
        title: { en: "Automated ingestion", pt: "Ingestão automatizada" },
        text: {
          en: "An n8n workflow collects jobs from Jooble, courses from Microsoft Learn and a curated list of projects.",
          pt: "Um fluxo no n8n coleta vagas da Jooble, cursos do Microsoft Learn e uma curadoria de projetos.",
        },
      },
      {
        title: { en: "Complementary hours", pt: "Horas complementares" },
        text: {
          en: "Students can follow the extra hours that their course requires.",
          pt: "O estudante acompanha as horas complementares que o curso exige.",
        },
      },
    ],
    process: [
      {
        en: "ImPulsa was the team project for the final AI & Data challenge. I was responsible for testing the data sources and connecting them in n8n.",
        pt: "O ImPulsa foi o projeto em equipe do desafio final de IA e Dados. Fiquei responsável por testar as fontes de dados e integrá-las no n8n.",
      },
      {
        en: "I compared candidate sources and recorded their limits. The workflow normalizes each one, then sends the records on to cleaning and text analysis in Python.",
        pt: "Comparei as fontes candidatas e registrei os limites de cada uma. O fluxo padroniza os dados e envia os registros para a limpeza e a análise de texto em Python.",
      },
      {
        en: "In a test with 156 records, running the workflow again added no duplicates, and a project marked as closed left the open list.",
        pt: "Em um teste com 156 registros, rodar o fluxo de novo não criou duplicatas, e um projeto marcado como encerrado saiu da lista de abertos.",
      },
    ],
    note: {
      en: "The repository belongs to a teammate and I contribute as a collaborator. The live version requires an account.",
      pt: "O repositório é de um colega e participo como colaborador. A versão online pede uma conta.",
    },
  },
  {
    slug: "truco-river",
    title: { en: "Truco River", pt: "Truco River" },
    category: { en: "Full Stack / Gaming / Real Time", pt: "Full Stack / Jogos / Tempo Real" },
    description: {
      en: "An online card game inspired by traditional Truco from southern Brazil, with real-time multiplayer, player accounts, and tournaments with full brackets.",
      pt: "Um jogo de cartas online inspirado no truco gaúcho, com partidas multijogador em tempo real, contas de jogador e torneios com chaveamento.",
    },
    technologies: ["JavaScript", "Node.js", "Express", "Socket.io", "PostgreSQL"],
    github: "https://github.com/Mohamad-Aassaf/Truco-River",
    demo: "https://truco-river.vercel.app",
    screenshots: [
      { src: "/images/projects/truco-river-game.webp", width: 2560, height: 1440, alt: { en: "A Truco River match against a bot", pt: "Partida do Truco River contra um bot" } },
      { src: "/images/projects/truco-river.webp", width: 2560, height: 1440, alt: { en: "Truco River home screen", pt: "Tela inicial do Truco River" } },
    ],
    highlights: [
      {
        title: { en: "Real-time matches", pt: "Partidas em tempo real" },
        text: {
          en: "One against one or in pairs, in private rooms joined with a short code.",
          pt: "Um contra um ou em duplas, em salas privadas com código de acesso.",
        },
      },
      {
        title: { en: "Tournaments", pt: "Torneios" },
        text: {
          en: "Knockout brackets with check-in, best-of series, deadlines and a third-place match.",
          pt: "Chave eliminatória com check-in, séries em melhor de, prazos e disputa de terceiro lugar.",
        },
      },
      {
        title: { en: "Bots", pt: "Bots" },
        text: {
          en: "Computer players fill empty seats or help someone practise alone.",
          pt: "Jogadores do computador completam a mesa ou servem para treinar sozinho.",
        },
      },
      {
        title: { en: "Accounts and friends", pt: "Contas e amigos" },
        text: {
          en: "Players can keep their history, add friends and watch matches, or simply join as guests.",
          pt: "Dá para guardar o histórico, adicionar amigos e assistir a partidas, ou só entrar como convidado.",
        },
      },
    ],
    process: [
      {
        en: "The rules of truco live in an engine of their own, separate from the network code and covered by tests for card ranking, tie-breaks and Envido and Flor scoring.",
        pt: "As regras do truco ficam em um motor próprio, separado do código de rede e com testes para a força das cartas, os desempates e a pontuação de Envido e Flor.",
      },
      {
        en: "The server, built with Node.js and Socket.io, is the only source of truth. It controls turns, deadlines and reconnections, and stores accounts in PostgreSQL.",
        pt: "O servidor, em Node.js com Socket.io, é a única fonte da verdade. Ele controla turnos, prazos e reconexões, e guarda as contas no PostgreSQL.",
      },
    ],
  },
  {
    slug: "fruki-recommendation",
    title: { en: "Fruki Recommendation Engine", pt: "Motor de Recomendação Fruki" },
    category: { en: "Data / Back End / Mobile", pt: "Dados / Back-end / Mobile" },
    description: {
      en: "A product recommendation engine for beverage sales, built for a Geração Caldeira 2026 challenge. It suggests what each store does not buy yet, and explains why.",
      pt: "Um motor de recomendação de produtos para a venda de bebidas, feito em um desafio do Geração Caldeira 2026. Ele sugere o que cada ponto de venda ainda não compra e explica o motivo.",
    },
    technologies: ["Java", "Spring Boot", "React Native", "TypeScript", "H2"],
    github: "https://github.com/Mohamad-Aassaf/DesafioGC_Fruki",
    team: {
      en: "Group project with Arthur Soares Louis, Gabriela Schumacher, Bernardo Cavalheiro Pinho Sousa and Kleberson Alcântara.",
      pt: "Projeto em grupo com Arthur Soares Louis, Gabriela Schumacher, Bernardo Cavalheiro Pinho Sousa e Kleberson Alcântara.",
    },
    screenshots: [
      { src: "/images/projects/fruki-home.webp", width: 1170, height: 2340, alt: { en: "App home screen with the customers to visit first", pt: "Início do app, com os clientes para visitar primeiro" } },
      { src: "/images/projects/fruki-customer.webp", width: 1170, height: 2340, alt: { en: "Suggestions for a customer, each with its reasons", pt: "Sugestões para um cliente, cada uma com os motivos" } },
      { src: "/images/projects/fruki-whatsapp.webp", width: 1170, height: 2340, alt: { en: "Preview of the suggestions sent by WhatsApp", pt: "Prévia das sugestões enviadas pelo WhatsApp" } },
    ],
    teamPhoto: {
      src: "/images/projects/fruki-team.jpg",
      width: 2000,
      height: 1333,
      alt: { en: "Mohamad and the team around a table during the Geração Caldeira challenge", pt: "Mohamad e a equipe em volta de uma mesa durante o Desafio GC" },
    },
    highlights: [
      {
        title: { en: "Explained suggestions", pt: "Sugestões explicadas" },
        text: {
          en: "Every product in the ranking comes with the reason it was chosen.",
          pt: "Cada produto do ranking vem com o motivo da escolha.",
        },
      },
      {
        title: { en: "Four signals", pt: "Quatro sinais" },
        text: {
          en: "Similar customers, products bought together, a 14-day weather forecast and nearby events.",
          pt: "Clientes parecidos, produtos comprados juntos, previsão do tempo de 14 dias e eventos próximos.",
        },
      },
      {
        title: { en: "App for the salesperson", pt: "App para o vendedor" },
        text: {
          en: "A React Native app connected to the API.",
          pt: "Um aplicativo em React Native ligado à API.",
        },
      },
      {
        title: { en: "Works without the API", pt: "Funciona sem a API" },
        text: {
          en: "If the server is down, the app uses a local engine and lets the salesperson know.",
          pt: "Se o servidor cair, o app usa um motor local e avisa o vendedor.",
        },
      },
    ],
    process: [
      {
        en: "Our team of five brought together the AI & Data and Java tracks to work on a problem proposed by Fruki Bebidas. We built the MVP, pitched it to an executive panel and finished among the four finalists. We then presented it again in front of all the other teams and companies.",
        pt: "Nosso grupo de cinco pessoas juntou as trilhas de IA e Dados e de Java para resolver um problema proposto pela Fruki Bebidas. Construímos o MVP, apresentamos para uma banca executiva e ficamos entre os quatro finalistas. Depois, reapresentamos o projeto na frente de todas as outras equipes e empresas.",
      },
      {
        en: "The Spring Boot API validates and cleans the data, applies business rules and scores each product. It then limits similar items so the ranking stays varied.",
        pt: "A API em Spring Boot valida e limpa os dados, aplica as regras de negócio e pontua cada produto. Depois limita itens parecidos, para o ranking ter variedade.",
      },
      {
        en: "We compared two versions of the engine by hiding purchases from the demo base and checking whether they returned in the top three. The second version found 79.4% of them, against 56.8% in the first.",
        pt: "Comparamos duas versões do motor escondendo compras da base de demonstração e vendo se elas voltavam entre as três primeiras sugestões. A segunda versão acertou 79,4%, contra 56,8% da primeira.",
      },
    ],
    note: {
      en: "Geração Caldeira challenge. Customers, purchases and weather are simulated data, so the results are illustrative.",
      pt: "Desafio do Geração Caldeira. Clientes, compras e clima são dados simulados, então os resultados são ilustrativos.",
    },
  },
  {
    slug: "ai-data-experiments",
    title: { en: "AI & Data Experiments", pt: "Experimentos de IA e Dados" },
    category: {
      en: "Artificial Intelligence / Data / Automation",
      pt: "Inteligência Artificial / Dados / Automação",
    },
    description: {
      en: "A collection of experiments and practical solutions involving artificial intelligence, data analysis, local LLMs, and workflow automation.",
      pt: "Uma coleção de experimentos e soluções práticas com inteligência artificial, análise de dados, LLMs locais e automação de processos.",
    },
    technologies: ["Python", "FastAPI", "SQL", "n8n", "Ollama"],
    github: "https://github.com/Mohamad-Aassaf/GC_IA_Dados_2026",
    screenshots: [
      { src: "/images/projects/cidadela-westeros.webp", width: 2560, height: 1920, alt: { en: "Interactive documentation of the Cidadela de Westeros API", pt: "Documentação interativa da API Cidadela de Westeros" } },
    ],
    highlights: [
      {
        title: { en: "Financial alert", pt: "Alerta financeiro" },
        text: {
          en: "An n8n workflow that emails exchange rates, Bitcoin and the Selic rate twice a day, and flags unusual changes.",
          pt: "Um fluxo no n8n que envia câmbio, Bitcoin e Selic por e-mail duas vezes ao dia e destaca variações fora do normal.",
        },
        github: "https://github.com/Mohamad-Aassaf/n8n-alerta-financeiro",
      },
      {
        title: { en: "APIs with Python: Cidadela de Westeros", pt: "APIs com Python: Cidadela de Westeros" },
        text: {
          en: "REST API in FastAPI to register characters and houses, with validation, pagination, a SQLite database and automated tests.",
          pt: "API REST em FastAPI para cadastrar personagens e casas, com validação, paginação, banco SQLite e testes automatizados.",
        },
        github: "https://github.com/Mohamad-Aassaf/cidadela-westeros",
      },
      {
        title: { en: "Local LLMs", pt: "LLMs locais" },
        text: {
          en: "Language models running on my own machine with Ollama, alongside hosted APIs.",
          pt: "Modelos de linguagem rodando na minha máquina com o Ollama, ao lado de APIs hospedadas.",
        },
      },
    ],
    process: [
      {
        en: "Much of this work comes from the AI & Data track at Geração Caldeira 2026, with practical challenges in Python, SQL, APIs and automation.",
        pt: "Boa parte deste trabalho vem da trilha de IA e Dados do Geração Caldeira 2026, com Python, SQL, APIs e automação em desafios práticos.",
      },
      {
        en: "What proves useful moves into larger projects, as happened with the AI tutor in EduFinance.",
        pt: "O que se mostra útil vai para projetos maiores, como aconteceu com o tutor de IA do EduFinance.",
      },
    ],
  },
  {
    slug: "foxhole-tactical-map",
    compact: true,
    title: { en: "Foxhole Tactical Map", pt: "Foxhole Tactical Map" },
    category: {
      en: "3D / Mapping / Interactive Applications",
      pt: "3D / Mapas / Aplicações Interativas",
    },
    description: {
      en: "An interactive 3D tactical map designed to support strategic planning, geographic exploration, logistics organization, and community collaboration.",
      pt: "Um mapa tático 3D interativo, feito para apoiar planejamento estratégico, exploração geográfica, organização logística e colaboração da comunidade.",
    },
    technologies: ["Three.js", "WebGL", "JavaScript", "Python", { en: "Geospatial Visualization", pt: "Visualização Geoespacial" }],
    screenshots: [
      { src: "/images/projects/foxhole-map.jpg", width: 1280, height: 720, alt: { en: "3D map: hexagons falling into place, provinces lighting up and a flight over Deadlands", pt: "Mapa 3D: hexágonos se encaixando, províncias acendendo e um voo sobre Deadlands" } },
    ],
    video: "/videos/foxhole-map.mp4",
    highlights: [
      {
        title: { en: "A world in 3D", pt: "Um mundo em 3D" },
        text: {
          en: "Terrain, roads, buildings and vegetation positioned from the game's own map data.",
          pt: "Relevo, estradas, construções e vegetação posicionados a partir dos dados do mapa do jogo.",
        },
      },
      {
        title: { en: "War state", pt: "Estado da guerra" },
        text: {
          en: "Structures and territory control read from the game's official War API.",
          pt: "Estruturas e controle de território lidos da War API oficial do jogo.",
        },
      },
      {
        title: { en: "Logistics", pt: "Logística" },
        text: {
          en: "Truck, ship and aircraft routes, with a ruler that measures distances in metres.",
          pt: "Rotas de caminhão, navio e avião, com uma régua que mede distâncias em metros.",
        },
      },
      {
        title: { en: "Shared planning", pt: "Planejamento em grupo" },
        text: {
          en: "Drawings, pings and notes that a group can edit together on the same map.",
          pt: "Desenhos, marcações e notas que um grupo edita junto no mesmo mapa.",
        },
      },
    ],
    process: [
      {
        en: "Python scripts convert raw map data into lightweight files, and a Three.js application draws them in the browser.",
        pt: "Scripts em Python convertem os dados brutos do mapa em arquivos leves, e uma aplicação em Three.js os desenha no navegador.",
      },
      {
        en: "Most of the later work went into performance, with simplified distant objects and hidden geometry skipped, so it also runs on modest computers.",
        pt: "Boa parte do trabalho seguinte foi de desempenho, com objetos distantes simplificados e geometria escondida ignorada, para rodar também em computadores modestos.",
      },
    ],
    note: {
      en: "Unofficial fan project, not affiliated with the developers of Foxhole.",
      pt: "Projeto não oficial, feito por fã e sem vínculo com os desenvolvedores de Foxhole.",
    },
  },
];

export type SmallProject = { title: string; description: Text; technologies: string; github: string; demo?: string };

/** Lista curta, abaixo dos projetos em destaque. */
export const moreProjects: SmallProject[] = [
  {
    title: "Portas Abertas IFSul",
    description: {
      en: "Interactive site for the IFSul open day, with voting and live results.",
      pt: "Site interativo do Portas Abertas do IFSul, com votação e resultados ao vivo.",
    },
    technologies: "Next.js, Supabase",
    github: "https://github.com/Mohamad-Aassaf/Portas-Abertas-IFsul",
    demo: "https://portas-abertas-ifsul.vercel.app",
  },
  {
    title: "Cidadela de Westeros",
    description: {
      en: "REST API for characters and houses, with pagination, validation and automated tests.",
      pt: "API REST de personagens e casas, com paginação, validação e testes automatizados.",
    },
    technologies: "Python, FastAPI, SQLModel",
    github: "https://github.com/Mohamad-Aassaf/cidadela-westeros",
  },
  {
    title: "Alerta Financeiro",
    description: {
      en: "Scheduled market summary by email, with backup data sources when an API fails.",
      pt: "Resumo do mercado por e-mail em horário fixo, com fontes reserva quando uma API falha.",
    },
    technologies: "n8n, JavaScript",
    github: "https://github.com/Mohamad-Aassaf/n8n-alerta-financeiro",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
