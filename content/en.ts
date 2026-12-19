import type { Content } from "./types";

const message =
  "Hi Matheus! I came from your website, liked your work and would like to know more about your services.";

// Only statements confirmed by Matheus belong here.
export const en: Content = {
  htmlLang: "en",
  meta: {
    title: "Matheus Tacto | Portfolio",
    description:
      "I build automations, integrate CRMs and develop web systems for companies that lose time moving data from one place to another.",
  },
  languageLabel: "Language",
  nav: { label: "Sections", services: "Services", skills: "Skills", about: "About", contact: "Contact" },
  hero: { greeting: "Hi! My name is", tagline: "Automations, CRM integration and web systems for businesses", social: "Get in touch", scroll: "Scroll down" },
  welcome: {
    before: "From manual work to ",
    highlight: "automated",
    after: ".",
    intro:
      "I turn repetitive tasks into automatic flows that help your day-to-day, with automations, CRM integrations and web systems.",
  },
  services: {
    title: "Services",
    zoom: { zoomDesktop: "Enlarge the computer screen", zoomMobile: "Enlarge the phone screen", previous: "Previous", next: "Next", close: "Close", drag: "Drag the image to see the whole screen." },
    imageSuffix: "-en",
    featured: {
      name: "Web applications",
      problem: "My workout lives on paper and I can't tell if I'm progressing.",
      delivery:
        "FitFlow: a web app to plan workouts, log weights, organize your diet and track progress, on phone or desktop. The app is in Portuguese.",
      screensLabel: "FitFlow screens",
      screens: [
        { id: "home", label: "Home", alt: "FitFlow home screen with today's workout and achievements (in Portuguese)" },
        { id: "workouts", label: "Workouts", alt: "Weekly workout in FitFlow with sets, reps and weights (in Portuguese)" },
        { id: "diet", label: "Diet", alt: "FitFlow diet screen with calories, macros and meals (in Portuguese)" },
        { id: "progress", label: "Progress", alt: "FitFlow progress screen with a workout calendar (in Portuguese)" },
      ],
    },
    items: [
      {
        kind: "contracts",
        name: "Contract automation",
        problem: "The client signed and I still have to type everything into the CRM and spreadsheet.",
        delivery:
          "Once it's signed, it's logged: the automation fills your CRM and spreadsheet and attaches the contract, with no typing.",
        desktopAlt: "Example: deal filled in on the CRM and the new client in the sales spreadsheet",
        mobileAlt: "Example: contract signed on a phone",
      },
      {
        kind: "dashboard",
        name: "Sales dashboard",
        problem: "To know how much I sold this month, I have to merge several spreadsheets.",
        delivery: "One panel with your sales, revenue and contracts, updated automatically.",
        desktopAlt: "Example: dashboard with revenue, contracts, weekly sales and funnel, with made-up numbers",
        mobileAlt: "Example: today's sales on a phone, with made-up numbers",
      },
      {
        kind: "crm",
        name: "Custom CRM",
        problem: "My clients are scattered across chats and spreadsheets, and I forget to follow up.",
        delivery: "A CRM built around your process, with a sales pipeline, each client's history and reports.",
        more: "See all 3 screens",
        screens: [
          { title: "Sales pipeline", alt: "Example: sales pipeline with key figures and 12 made-up deals" },
          { title: "Client record", alt: "Example: a made-up client's record with stage, history and tasks" },
          { title: "Reports", alt: "Example: monthly revenue, lead sources and team, with made-up numbers" },
        ],
      },
      {
        kind: "landing",
        name: "Landing pages",
        problem: "I need a page that presents my project and convinces whoever lands on it.",
        delivery: "Pages for desktop and mobile, with a look made to fit your project.",
        more: "See the 4 screens",
        screens: [
          { title: "Top of the page", alt: "Top of the Divertidamente Amazônia landing page, with a headline and event photos (in Portuguese)" },
          { title: "Impact", alt: "Results section of the landing page, with numbers, bars per year and an indicators table (in Portuguese)" },
          { title: "The three journeys", alt: "Section about the project's three journeys, with text, numbers and photos (in Portuguese)" },
          { title: "In the press", alt: "Press section, with counters by type and a list of articles (in Portuguese)" },
        ],
      },
    ],
  },
  skills: {
    title: "Skills",
    hint: "Click a key, use the arrow keys or swipe.",
    previous: "Previous",
    next: "Next",
    items: [
      { id: "n8n", description: "Automations that connect forms, checkout, contract signing and CRM." },
      { id: "hubspot", description: "Integration and automation of deals, contacts and attachments in the CRM." },
      { id: "bitrix24", description: "CRM automation, with records updated without manual typing." },
      { id: "ai", description: "Artificial intelligence applied inside automations." },
      { id: "javascript", description: "The language that brings web pages and systems to life." },
      { id: "typescript", description: "JavaScript with types, for fewer mistakes as a project grows." },
      { id: "python", description: "Scripts and integrations for when a ready-made flow is not enough." },
      { id: "java", description: "Object-oriented programming language." },
      { id: "html", description: "The structure of every web page." },
      { id: "css", description: "Look, layout and adapting to phones." },
      { id: "sql", description: "Querying and organizing data in the database." },
      { id: "react", description: "Interfaces built from components." },
      { id: "nodejs", description: "JavaScript running on the server." },
      { id: "supabase", description: "Database and backbone for web systems." },
      { id: "postgresql", description: "Where the data is stored and organized." },
      { id: "zapsign", description: "Contract signing connected to the CRM." },
      { id: "git", description: "Version control for code." },
      { id: "github", description: "Version control and code history." },
    ],
  },
  about: {
    title: "This is me:",
    photoAlt: "Matheus Tacto, wearing a black polo shirt with arms crossed",
    story:
      "I've been working in tech since February 2024, building automations, AI solutions and CRM integrations. I keep learning so I can solve bigger problems.",
    facts: [
      { text: "Working in tech since February 2024" },
      { text: "Software Engineer" },
      { text: "I turn repetitive tasks into automatic processes" },
    ],
  },
  contact: {
    title: "Shall we talk?",
    lead: "Tell me which task is eating up your team's time.",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage: message,
    email: "Send an email",
    emailSubject: "Contact from your website",
    emailMessage: message,
    linkedin: "View LinkedIn",
    newTab: "opens in a new tab",
  },
};
