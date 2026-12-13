import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siHubspot,
  siJavascript,
  siN8n,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTypescript,
} from "simple-icons";

/** Keycap look for each skill. Logos come from simple-icons; the others use a short monogram. */
type Logo = { name: string; color: string; ink: string; path?: string; monogram?: string };

const sparkle =
  "M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z";

export const logos: Record<string, Logo> = {
  n8n: { name: "n8n", color: "#ea4b71", ink: "#ffffff", path: siN8n.path },
  hubspot: { name: "HubSpot", color: "#ff7a59", ink: "#ffffff", path: siHubspot.path },
  bitrix24: { name: "Bitrix24", color: "#2fc7f7", ink: "#09090c", monogram: "B24" },
  ai: { name: "IA", color: "#8b5cf6", ink: "#ffffff", path: sparkle },
  python: { name: "Python", color: "#3776ab", ink: "#ffffff", path: siPython.path },
  supabase: { name: "Supabase", color: "#3ecf8e", ink: "#09090c", path: siSupabase.path },
  postgresql: { name: "PostgreSQL", color: "#4169e1", ink: "#ffffff", path: siPostgresql.path },
  zapsign: { name: "ZapSign", color: "#ffc21a", ink: "#09090c", monogram: "ZS" },
  javascript: { name: "JavaScript", color: "#f7df1e", ink: "#09090c", path: siJavascript.path },
  typescript: { name: "TypeScript", color: "#3178c6", ink: "#ffffff", path: siTypescript.path },
  java: { name: "Java", color: "#e76f00", ink: "#ffffff", path: siOpenjdk.path },
  html: { name: "HTML", color: "#e34f26", ink: "#ffffff", path: siHtml5.path },
  css: { name: "CSS", color: "#663399", ink: "#ffffff", path: siCss.path },
  sql: { name: "SQL", color: "#e2e8f0", ink: "#09090c", monogram: "SQL" },
  react: { name: "React", color: "#20232a", ink: "#61dafb", path: siReact.path },
  nodejs: { name: "Node.js", color: "#5fa04e", ink: "#ffffff", path: siNodedotjs.path },
  git: { name: "Git", color: "#f05032", ink: "#ffffff", path: siGit.path },
  github: { name: "GitHub", color: "#30363d", ink: "#ffffff", path: siGithub.path },
};
