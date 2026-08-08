import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";

export const DATA = {
  name: "Felipe Godinho Veras",
  initials: "FGV",
  url: "https://felipev.dev",
  location: "Distrito Federal, Brasil",
  locationLink: "https://www.google.com/maps/place/Distrito+Federal",
  description:
    "Analista de Produtos | IA e Automação | Produtos B2B | APIs, RAG e produtos orientados a dados",
  summary:
    "Trabalho com produto há alguns anos, sempre muito próximo da operação e dos problemas reais do cliente. Hoje atuo na Autotrac, evoluindo produtos de telemetria e gestão de jornada. Meu foco está em resolver problemas que impactam a operação no dia a dia, seja melhorando fluxos, integrando sistemas ou simplificando a experiência do usuário.\n\nNa prática, meu trabalho envolve entender onde estão os gargalos com clientes e operação, priorizar backlog com base em impacto real, conectar áreas técnicas e de negócio e tirar soluções do papel, principalmente com APIs, automações e IA.\n\nTenho explorado IA aplicada a produto, incluindo **LLMs, RAG e automação**, principalmente em cenários de suporte e eficiência operacional. Paralelamente, desenvolvi o **AMAR Baby**, um SaaS de rotina e sono infantil que construí do zero, incluindo produto, tecnologia e deploy. Gosto de atuar onde produto e tecnologia se encontram, principalmente em contextos B2B e sistemas complexos.",
  avatarUrl: "/foto perfil.webp",
  skills: [
    { name: "Product Discovery", icon: null },
    { name: "Roadmap", icon: null },
    { name: "Backlog Management", icon: null },
    { name: "Agile", icon: null },
    { name: "Scrum", icon: null },
    { name: "LLMs / RAG", icon: null },
    { name: "Chatbots", icon: null },
    { name: "APIs & Webhooks", icon: null },
    { name: "n8n / Flowise", icon: null },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Supabase", icon: null },
    { name: "UX Design", icon: null },
    { name: "Figma", icon: null },
    { name: "Power BI", icon: null },
    { name: "Python", icon: Python },
    { name: "Typescript", icon: Typescript },
    { name: "React / Next.js", icon: ReactLight },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Início" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "felipeverasg@gmail.com",
    tel: "+5561985194036",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/felipeveras",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/felipe-verasg",
        icon: Icons.linkedin,
        navbar: true,
      },
      Portfolio: {
        name: "Portfólio",
        url: "https://felipev.dev",
        icon: Icons.globe,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/felipeveras",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Enviar E-mail",
        url: "mailto:felipeverasg@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Autotrac",
      href: "https://www.autotrac.com.br",
      badges: [],
      location: "Distrito Federal, Brasil",
      title: "Analista de Produtos",
      logoUrl: "/autotrac.webp",
      start: "Junho 2023",
      end: "Atual",
      description:
        "Atuo no desenvolvimento e evolução de produtos digitais B2B para telemetria e gestão de frotas.\n\n- Defino e priorizo backlog a partir de necessidades de clientes, operação e dados disponíveis.\n- Conduzo discovery, levantamento de requisitos, especificação funcional e validação de soluções.\n- Estruturo roadmaps e acompanho releases com desenvolvimento, suporte, operação e pós-vendas.\n- Liderei entregas como o redesign do app Autotrac Motorista, a inclusão de dados de telemetria e a implementação de banco de horas.\n- Participei da implementação de registros AFD/AEJ, cobrindo entendimento da legislação, testes, homologação e acompanhamento inicial em clientes.\n- Desenvolvo soluções com LLMs, RAG, automação e chatbots, incluindo a migração de um chatbot interno para RAGFlow.",
    },
    {
      company: "Autotrac",
      href: "https://www.autotrac.com.br",
      badges: [],
      location: "Distrito Federal, Brasil",
      title: "Monitor Técnico / Supervisor Técnico",
      logoUrl: "/autotrac.webp",
      start: "Dezembro 2021",
      end: "Maio 2023",
      description:
        "Atuei na ponte entre a operação e as áreas técnicas, com foco em qualidade e melhoria contínua.\n\n- Monitorei a qualidade do atendimento em call center técnico.\n- Acompanhei KPIs e produzi relatórios de performance.\n- Identifiquei oportunidades de melhoria em processos e experiência do cliente.\n- Apoiei o treinamento e o desenvolvimento de equipes operacionais.",
    },
    {
      company: "Autotrac",
      href: "https://www.autotrac.com.br",
      badges: [],
      location: "Distrito Federal, Brasil",
      title: "Backoffice Técnico",
      logoUrl: "/autotrac.webp",
      start: "Junho 2016",
      end: "Dezembro 2021",
      description:
        "Atuei na investigação de problemas e na validação de mudanças em produtos e sistemas.\n\n- Analisei e resolvi chamados técnicos de nível 2.\n- Executei testes de sistemas, APIs e novas funcionalidades.\n- Reproduzi cenários e organizei informações para as equipes de desenvolvimento.\n- Apoiei a melhoria contínua dos produtos a partir de problemas observados na operação.",
    },
    {
      company: "Autotrac",
      href: "https://www.autotrac.com.br",
      badges: [],
      location: "Distrito Federal, Brasil",
      title: "Operador Técnico",
      logoUrl: "/autotrac.webp",
      start: "Maio 2014",
      end: "Junho 2016",
      description:
        "Iniciei minha trajetória profissional no atendimento técnico a clientes.\n\n- Diagnostiquei e resolvi problemas em sistemas.\n- Atendi clientes por telefone, chat e e-mail.\n- Registrei e acompanhei chamados até a resolução.\n- Desenvolvi a visão de operação e de usuário que hoje aplico no trabalho com produtos.",
    },
  ],
  education: [
    {
      school: "IESB",
      href: "https://www.iesb.br",
      degree: "Tecnólogo em Segurança da Informação",
      logoUrl: "/iesb.webp",
      start: "2011",
      end: "2013",
    },
  ],
  projects: [
    {
      title: "AMAR Baby",
      href: "https://amar.felipev.dev",
      dates: "Projeto próprio",
      active: true,
      description:
        "Produto próprio desenvolvido end-to-end para apoiar famílias no acompanhamento da rotina e do sono infantil.\n\n- Modelei a proposta de valor, os fluxos e a experiência do usuário.\n- Construí a aplicação PWA, backend e banco com Supabase.\n- Implementei regras de negócio baseadas em janelas de sono.\n- Criei dashboards, gráficos e timeline para transformar registros em contexto útil.\n- Faço deploy e evoluo a infraestrutura com VPS e Coolify.",
      technologies: [
        "React",
        "Next.js",
        "Typescript",
        "Supabase",
        "TailwindCSS",
        "Shadcn UI",
        "Coolify",
      ],
      links: [
        {
          type: "Website",
          href: "https://amar.felipev.dev",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/1.webp",
      images: [
        "/1.webp",
        "/2.webp",
        "/3.webp",
        "/4.webp",
        "/5.webp",
        "/6.webp",
        "/7.webp",
      ],
      video: "",
    },
    {
      title: "Chatbot interno com RAGFlow",
      href: "",
      dates: "Homologação e uso interno",
      active: true,
      description:
        "Evolução de uma solução interna de suporte pós-venda, ainda fora de produção.\n\n- Migrei o motor do chatbot para RAGFlow e preparei embeddings da documentação.\n- Atualizei e ajustei o frontend para consumir a solução.\n- Incluí monitoramento com Uptime Kuma e versionamento no GitHub da empresa.\n- Comuniquei a solução ao call center e à área de pós-vendas.\n- Propus um processo de manutenção periódica do conteúdo por produto.\n\n*O impacto quantitativo ainda não foi medido; não atribuo ao projeto redução de chamados ou aumento de precisão sem evidência.*",
      technologies: [
        "Python",
        "n8n",
        "Flowise",
        "Qdrant",
        "OpenAI",
        "PostgreSQL",
      ],
      links: [],
      image: "",
      images: [],
      video: "",
    },
    {
      title: "Produto de gestão de multas",
      href: "",
      dates: "Pesquisa e especificação",
      active: false,
      description:
        "Discovery de um produto para gestão de multas, com desenvolvimento ainda não iniciado.\n\n- Realizei pesquisa de campo e conversei com clientes interessados.\n- Investiguei o mercado e as oportunidades do produto.\n- Pesquisei APIs, avaliei alternativas técnicas e negociei condições com fornecedores.\n- Apresentei a solução para stakeholders e produzi a especificação funcional completa.\n\nO projeto aguarda priorização da equipe para entrar em desenvolvimento.",
      technologies: ["Product Discovery", "Pesquisa de campo", "APIs", "Especificação funcional"],
      links: [],
      image: "",
      images: [],
      video: "",
    },
  ],
  hackathons: [
    {
      title: "AI Product Builders",
      dates: "Tera",
      location: "Brasil",
      description: "Certificação em construção de produtos com Inteligência Artificial.",
      image: "/8.webp",
      links: [],
    },
    {
      title: "Agentes de IA: Como Configurar e Otimizar Resultados",
      dates: "",
      location: "",
      description: "Certificação em configuração e otimização de agentes de IA.",
      image: "",
      links: [],
    },
    {
      title: "Produtividade e Gestão do Tempo",
      dates: "",
      location: "",
      description: "Certificação em produtividade e gestão do tempo.",
      image: "",
      links: [],
    },
    {
      title: "Privacidade e Proteção de Dados (LGPD)",
      dates: "",
      location: "",
      description: "Certificação em privacidade e proteção de dados conforme a LGPD.",
      image: "",
      links: [],
    },
    {
      title: "Construindo Agentes com OpenAI Agent Kit",
      dates: "",
      location: "",
      description: "Certificação em construção de agentes com OpenAI Agent Kit.",
      image: "",
      links: [],
    },
    {
      title: "Fundamentos de Produtos com IA & Agentes",
      dates: "",
      location: "",
      description: "Certificação em fundamentos de produtos com inteligência artificial e agentes.",
      image: "",
      links: [],
    },
  ],
} as const;
