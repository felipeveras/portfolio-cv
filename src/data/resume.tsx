import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Felipe Godinho Veras",
  initials: "FGV",
  url: "https://felipev.dev",
  location: "Distrito Federal, Brasil",
  locationLink: "https://www.google.com/maps/place/Distrito+Federal",
  description:
    "Analista de produtos apaixonado por IA, automação e sistemas SaaS.",
  summary:
    "Analista de produtos com experiência em desenvolvimento e evolução de produtos digitais B2B, com forte atuação em **IA, automação e sistemas SaaS**. Experiência prática em **Product Discovery, definição de roadmap, priorização de backlog e integração de sistemas via APIs**.\n\nAtuação orientada a dados (**data-driven**) com foco em **melhoria de eficiência operacional, experiência do usuário (UX) e escalabilidade de produtos**. Experiência no desenvolvimento de soluções com **LLMs, RAG, chatbots e automações**.",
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
        "Atuação no desenvolvimento e evolução de produtos digitais voltados à telemetria e gestão de frotas. Definição e priorização de backlog com base em dados operacionais e necessidades de clientes. Participação ativa em Product Discovery, levantamento de requisitos e validação de soluções. Desenvolvimento de soluções com IA (LLMs, RAG, automação e chatbots).",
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
        "Monitoramento e análise de qualidade de atendimento em call center técnico. Acompanhamento de indicadores (KPIs) e geração de relatórios de performance. Treinamento e desenvolvimento de equipes operacionais.",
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
        "Análise e resolução de chamados técnicos de nível 2. Testes de sistemas, APIs e validação de funcionalidades. Interface com equipes de desenvolvimento e suporte.",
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
        "Atendimento técnico ao cliente, diagnóstico e resolução de problemas em sistemas, registro e acompanhamento de chamados.",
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
      dates: "2024 - Presente",
      active: true,
      description:
        "Aplicativo SaaS PWA de Rotina e Sono Infantil. Desenvolvimento completo end-to-end: ideação, UX, backend (Supabase) e deploy (Coolify). Foco em previsibilidade de sono e dashboards de dados.",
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
      title: "Automação e Chatbots com IA (RAG)",
      href: "#",
      dates: "2023 - Presente",
      active: true,
      description:
        "Desenvolvimento de soluções com LLMs, RAG e bases vetoriais (Qdrant). Integração com Flowise, n8n e APIs externas para automação de processos e suporte.",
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
      title: "Impactos da IA em Produtos",
      dates: "2024",
      location: "Online",
      description: "Especialização em como a IA transforma negócios e produtos digitais.",
      image: "",
      links: [],
    },
    {
      title: "Python for Data Science",
      dates: "IBM",
      location: "Online",
      description: "Certificação profissional em Python aplicado a ciência de dados.",
      image: "",
      links: [],
    },
  ],
} as const;
