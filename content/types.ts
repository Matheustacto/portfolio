export type Locale = "pt" | "en";

/** Services shown in a laptop and a phone. */
export type ShotKind = "contracts" | "dashboard";

type ServiceText = { name: string; problem: string; delivery: string };

export type Service = ServiceText &
  (
    | { kind: ShotKind; desktopAlt: string; mobileAlt: string }
    | { kind: "crm"; more: string; screens: { title: string; alt: string }[] }
  );

export type ScreenId = "home" | "workouts" | "diet" | "progress";

export type FeaturedProject = {
  name: string;
  badge: string;
  problem: string;
  delivery: string;
  screensLabel: string;
  screens: { id: ScreenId; label: string; alt: string }[];
};

export type Skill = { id: string; description: string };

export type Content = {
  htmlLang: string;
  meta: { title: string; description: string };
  languageLabel: string;
  nav: { label: string; services: string; skills: string; about: string; contact: string };
  hero: { greeting: string; social: string; scroll: string };
  welcome: { before: string; highlight: string; after: string; intro: string };
  services: {
    title: string;
    demoLabel: string;
    zoom: { zoomDesktop: string; zoomMobile: string; previous: string; next: string; close: string; drag: string };
    /** Added to the demo image names: each language has its own screens. */
    imageSuffix: "" | "-en";
    featured: FeaturedProject;
    items: Service[];
  };
  skills: {
    title: string;
    hint: string;
    previous: string;
    next: string;
    items: Skill[];
  };
  about: { title: string; photoAlt: string; story: string; facts: { icon: string; text: string }[] };
  contact: {
    title: string;
    lead: string;
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    emailSubject: string;
    emailMessage: string;
    linkedin: string;
    newTab: string;
  };
};
