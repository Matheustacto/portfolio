import type { Content } from "./types";

const message =
  "Olá, Matheus! Vim pelo seu site, gostei do seu trabalho e queria saber mais sobre os seus serviços.";

// Só entram aqui afirmações confirmadas pelo Matheus.
export const pt: Content = {
  htmlLang: "pt-BR",
  meta: {
    title: "Matheus Tacto | Portfólio",
    description:
      "Crio automações, integro CRMs e desenvolvo sistemas web para empresas que perdem tempo passando dados de um lugar para outro.",
  },
  languageLabel: "Idioma",
  nav: { label: "Seções", services: "Serviços", skills: "Skills", about: "Sobre", contact: "Contato" },
  hero: { greeting: "Prazer! Meu nome é", tagline: "Automações, integração de CRM e sistemas web para empresas", social: "Fale comigo", scroll: "Rolar para baixo" },
  welcome: {
    before: "Do processo manual ao ",
    highlight: "automatizado",
    after: ".",
    intro:
      "Eu transformo tarefas repetitivas em fluxos automáticos que ajudam no seu dia a dia, com automações, integração de CRMs e sistemas web.",
  },
  services: {
    title: "Serviços",
    zoom: { zoomDesktop: "Ampliar a tela do computador", zoomMobile: "Ampliar a tela do celular", previous: "Anterior", next: "Próxima", close: "Fechar", drag: "Arraste a imagem para ver a tela toda." },
    imageSuffix: "",
    featured: {
      name: "Aplicativos web",
      problem: "Meu treino fica no papel e eu não sei se estou evoluindo.",
      delivery:
        "FitFlow: app web para montar treinos, registrar cargas, organizar a dieta e acompanhar a evolução, no celular ou no computador.",
      screensLabel: "Telas do FitFlow",
      screens: [
        { id: "home", label: "Início", alt: "Tela inicial do FitFlow com o treino do dia e conquistas" },
        { id: "workouts", label: "Treinos", alt: "Treino da semana no FitFlow, com séries, repetições e carga" },
        { id: "diet", label: "Dieta", alt: "Tela de dieta do FitFlow com calorias, macros e refeições" },
        { id: "progress", label: "Progresso", alt: "Tela de progresso do FitFlow com calendário de treinos" },
      ],
    },
    items: [
      {
        kind: "contracts",
        name: "Automação de contratos",
        problem: "O cliente assinou e ainda preciso digitar tudo no CRM e na planilha.",
        delivery:
          "Assinou, está lançado: a automação preenche o CRM e a planilha e anexa o contrato, sem você digitar nada.",
        desktopAlt: "Exemplo: negócio preenchido no CRM e o novo cliente na planilha de vendas",
        mobileAlt: "Exemplo: contrato assinado no celular",
      },
      {
        kind: "dashboard",
        name: "Dashboard de vendas",
        problem: "Para saber quanto vendi no mês, preciso juntar várias planilhas.",
        delivery: "Um painel único com suas vendas, faturamento e contratos, atualizado automaticamente.",
        desktopAlt: "Exemplo: painel com faturamento, contratos, vendas por semana e funil, com números fictícios",
        mobileAlt: "Exemplo: vendas do dia no celular, com números fictícios",
      },
      {
        kind: "crm",
        name: "CRM sob medida",
        problem: "Meus clientes ficam espalhados em conversas e planilhas, e eu esqueço de retornar.",
        delivery: "Um CRM feito para o seu processo, com funil de vendas, histórico de cada cliente e relatórios.",
        more: "Ver as 3 telas",
        screens: [
          { title: "Funil de vendas", alt: "Exemplo: funil de vendas com indicadores e 12 negócios fictícios" },
          { title: "Ficha do cliente", alt: "Exemplo: ficha de um cliente fictício com etapa, histórico e tarefas" },
          { title: "Relatórios", alt: "Exemplo: receita por mês, origem dos contatos e equipe, com números fictícios" },
        ],
      },
      {
        kind: "landing",
        name: "Landing pages",
        problem: "Preciso de uma página que apresente meu projeto e convença quem chega.",
        delivery: "Páginas para computador e celular, com visual feito sob medida para o seu projeto.",
        more: "Ver as 4 telas",
        screens: [
          { title: "Início", alt: "Início da landing page do projeto Divertidamente Amazônia, com título e fotos de eventos" },
          { title: "Nosso impacto", alt: "Seção de resultados da landing page, com números, barras por ano e tabela de indicadores" },
          { title: "As três jornadas", alt: "Seção das três jornadas do projeto, com texto, números e fotos" },
          { title: "Na mídia", alt: "Seção de publicações na imprensa, com contadores por tipo e lista de matérias" },
        ],
      },
    ],
  },
  skills: {
    title: "Skills",
    hint: "Clique em uma tecla, use as setas ou arraste para o lado.",
    previous: "Anterior",
    next: "Próxima",
    items: [
      { id: "n8n", description: "Automações que ligam formulários, checkout, assinatura de contrato e CRM." },
      { id: "hubspot", description: "Integração e automação de negócios, contatos e anexos no CRM." },
      { id: "bitrix24", description: "Automação do CRM, com registros atualizados sem digitação manual." },
      { id: "ai", description: "Inteligência artificial aplicada dentro das automações." },
      { id: "javascript", description: "Linguagem que dá vida às páginas e aos sistemas web." },
      { id: "typescript", description: "JavaScript com tipos, para errar menos conforme o projeto cresce." },
      { id: "python", description: "Scripts e integrações quando o fluxo pronto não dá conta." },
      { id: "java", description: "Linguagem orientada a objetos." },
      { id: "html", description: "A estrutura de toda página web." },
      { id: "css", description: "Visual, layout e adaptação para celular." },
      { id: "sql", description: "Consultas e organização dos dados no banco." },
      { id: "react", description: "Interfaces montadas em componentes." },
      { id: "nodejs", description: "JavaScript rodando no servidor." },
      { id: "supabase", description: "Banco de dados e base para os sistemas web." },
      { id: "postgresql", description: "Onde os dados ficam guardados e organizados." },
      { id: "zapsign", description: "Assinatura de contratos ligada ao CRM." },
      { id: "git", description: "Controle de versões do código." },
      { id: "github", description: "Versionamento e histórico do código." },
    ],
  },
  about: {
    title: "Esse sou eu:",
    photoAlt: "Matheus Tacto, de camisa polo preta e braços cruzados",
    story:
      "Atuo com tecnologia desde fevereiro de 2024, desenvolvendo automações, soluções com IA e integrações de CRM. Sigo estudando para resolver problemas cada vez maiores.",
    facts: [
      { text: "Atuando com tecnologia desde fevereiro de 2024" },
      { text: "Engenheiro de Software" },
      { text: "Transformo tarefas repetitivas em processos automáticos" },
    ],
  },
  contact: {
    title: "Vamos conversar?",
    lead: "Conte qual tarefa está tomando o tempo da sua equipe.",
    whatsapp: "Falar no WhatsApp",
    whatsappMessage: message,
    email: "Enviar e-mail",
    emailSubject: "Contato pelo seu site",
    emailMessage: message,
    linkedin: "Ver LinkedIn",
    newTab: "abre em nova aba",
  },
};
