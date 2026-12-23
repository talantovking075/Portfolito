import type { BudgetRange, ContactMethod, FieldErrorCode, ProjectType, SubmitErrorCode } from "@/lib/inquiry";
import type { ProjectCategory, ProjectStatus } from "@/data/projects";

export interface Dictionary {
  meta: { title: string; description: string; ogTagline: string; projectTitle: string };
  nav: Record<"about" | "skills" | "projects" | "services" | "contact", string>;
  ui: Record<
    | "skipToContent" | "openMenu" | "closeMenu" | "menu" | "language" | "home" | "loading"
    | "toLight" | "toDark" | "email" | "phone" | "telegramChannel" | "opensInNewTab" | "backToTop" | "mainNavigation",
    string
  >;
  hero: Record<"greeting" | "role" | "headlineA" | "headlineB" | "intro" | "ctaPrimary" | "ctaSecondary" | "scroll" | "location" | "open" | "booked" | "visualLabel", string>;
  about: {
    title: string; lead: string; chapters: { title: string; body: string }[];
    panel: Record<"slider" | "front" | "back" | "caption", string>;
  };
  skills: { title: string; lead: string };
  projects: {
    title: string; lead: string; all: string; filterLabel: string; view: string; empty: string;
    categories: Record<ProjectCategory, string>;
    statuses: Record<ProjectStatus, string>;
    coverNote: string; code: string; live: string; category: string; status: string; stack: string; scope: string;
    links: string; stackPending: string; linksPending: string; statusPendingNote: string; back: string; next: string;
    similar: string; coverAlt: string;
  };
  services: { title: string; lead: string; includes: string; solves: string; receives: string };
  invite: { title: string; body: string; ctaForm: string; ctaTelegram: string; processTitle: string; steps: { title: string; body: string }[] };
  contact: {
    title: string; lead: string; directTitle: string;
    fields: Record<"name" | "telegram" | "method" | "phone" | "email" | "type" | "budget" | "description", string>;
    placeholders: Record<"name" | "telegram" | "phone" | "email" | "description", string>;
    optional: string; choose: string; characters: string; submit: string; sending: string; privacy: string;
    methods: Record<ContactMethod, string>;
    types: Record<ProjectType, string>;
    budgets: Record<BudgetRange, string>;
    validation: Record<FieldErrorCode, string>;
    errors: Record<SubmitErrorCode, string>;
    errorTitle: string; errorFallback: string; successTitle: string; successBody: string; sendAnother: string;
  };
  footer: { line: string; rights: string; nav: string; contacts: string };
  notFound: { title: string; body: string; cta: string };
}

export const en: Dictionary = {
  meta: {
    title: "T1lantov Official | Behruz Talantov, Full-Stack Developer",
    description:
      "Behruz Talantov is a full-stack developer from Uzbekistan who builds websites, web applications, APIs and Telegram bots. See the projects and send a project inquiry.",
    ogTagline: "Websites, APIs and Telegram bots",
    projectTitle: "{name} | T1lantov Official",
  },
  nav: { about: "About", skills: "Skills", projects: "Projects", services: "Services", contact: "Contact" },
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    language: "Language",
    home: "T1lantov Official, home",
    loading: "Loading",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    email: "Email",
    phone: "Phone",
    telegramChannel: "Telegram channel",
    opensInNewTab: "opens in a new tab",
    backToTop: "Back to top",
    mainNavigation: "Main navigation",
  },
  hero: {
    greeting: "Behruz Talantov",
    role: "Full-Stack Developer",
    headlineA: "I build what people see",
    headlineB: "and the system behind it.",
    intro: "Websites, web applications, APIs and Telegram bots, taken from the first idea to a working product.",
    ctaPrimary: "Let’s Work Together",
    ctaSecondary: "Explore My Projects",
    scroll: "Scroll",
    location: "Uzbekistan",
    open: "Open to new projects",
    booked: "Currently booked",
    visualLabel: "Abstract sculpture of folded gold and emerald rings",
  },
  about: {
    title: "Both sides of the screen",
    lead: "I’m Behruz Talantov, a full-stack developer from Uzbekistan. I like knowing how a product works all the way down, from the button someone presses to the record it leaves in a database.",
    chapters: [
      { title: "What I build", body: "Modern web applications, the backend systems and APIs that run them, and Telegram bots that take repetitive work off people’s hands." },
      { title: "How I think", body: "Clear beats clever. I would rather ship something small that works than something large that almost does, and I write code expecting someone else to read it." },
      { title: "What pulls me in", body: "The place where interface and server meet: how data moves, why a page feels fast, and how a simple chat window can become a real product." },
      { title: "How I learn", body: "By building. I started with HTML, CSS and JavaScript, moved on to React and Next.js, then to Node.js, Express and MongoDB. Each project adds something the last one didn’t need." },
      { title: "Where I’m heading", body: "Deeper into both frontend and backend engineering, towards products I can design, build and stand behind from end to end." },
    ],
    panel: {
      slider: "Drag to compare the interface with the code behind it",
      front: "What you see",
      back: "What runs behind it",
      caption: "Drag across it. This is the inquiry form from this site, and the code that receives it.",
    },
  },
  skills: {
    title: "The stack, layer by layer",
    lead: "Four layers that sit on top of each other in every product. No percentages here, only what each tool is for.",
  },
  projects: {
    title: "Selected projects",
    lead: "Marketplaces, bots and platforms. Each one says plainly what state it is in.",
    all: "All",
    filterLabel: "Filter projects by category",
    view: "View Project",
    empty: "Nothing in this category yet.",
    categories: { telegram: "Telegram", commerce: "Commerce", platform: "Platforms", website: "Websites" },
    statuses: {
      completed: "Completed",
      "in-development": "In development",
      concept: "Concept",
      "details-pending": "Details coming",
    },
    coverNote: "Cover artwork, not a product screenshot.",
    code: "View code on GitHub",
    live: "Open live site",
    category: "Category",
    status: "Status",
    stack: "Technologies",
    scope: "Scope",
    links: "Links",
    stackPending: "To be published with the project details.",
    linksPending: "No public link yet. Ask me about it directly.",
    statusPendingNote: "A full write-up of this project is still being prepared.",
    back: "All projects",
    next: "Next project",
    similar: "Discuss a similar project",
    coverAlt: "Abstract cover artwork for {name}",
  },
  services: {
    title: "What I can build for you",
    lead: "Four ways to work together. Pick the one closest to your problem and we can adjust from there.",
    includes: "What it includes",
    solves: "The problem",
    receives: "What you receive",
  },
  invite: {
    title: "Let’s build something meaningful.",
    body: "Tell me what you need in plain words. You don’t need a technical brief, and you will be talking to the person who writes the code.",
    ctaForm: "Describe your project",
    ctaTelegram: "Write on Telegram",
    processTitle: "How we would work",
    steps: [
      { title: "You describe it", body: "A few sentences about the goal, the deadline and anything that already exists." },
      { title: "We agree on scope", body: "I ask questions, then we settle what gets built, in what order and at what price." },
      { title: "You see it grow", body: "You get working versions along the way, so changes happen while they are still cheap." },
      { title: "It becomes yours", body: "Launch, source code and a walkthrough, so the project doesn’t depend on me to exist." },
    ],
  },
  contact: {
    title: "Start a project",
    lead: "Fill this in and it lands straight in my Telegram.",
    directTitle: "Or reach me directly",
    fields: {
      name: "Full name",
      telegram: "Telegram username",
      method: "How should I reply?",
      phone: "Phone number",
      email: "Email address",
      type: "Project type",
      budget: "Budget range",
      description: "Project description",
    },
    placeholders: {
      name: "Your name",
      telegram: "@username",
      phone: "+998 90 123 45 67",
      email: "you@example.com",
      description: "What do you want to build, who is it for, and when do you need it?",
    },
    optional: "optional",
    choose: "Choose one",
    characters: "{count} of {max} characters",
    submit: "Send inquiry",
    sending: "Sending…",
    privacy: "Your details are sent only to me on Telegram and are not stored on this site.",
    methods: { telegram: "Telegram", phone: "Phone", email: "Email" },
    types: {
      website: "Website",
      "telegram-bot": "Telegram bot",
      backend: "Backend / API",
      "full-stack": "Full-stack application",
      other: "Something else",
    },
    budgets: {
      "under-300": "Under $300",
      "300-1000": "$300 – $1,000",
      "1000-3000": "$1,000 – $3,000",
      "over-3000": "Over $3,000",
      unsure: "Not sure yet",
    },
    validation: {
      nameRequired: "Enter your name.",
      nameTooLong: "Use 80 characters or fewer.",
      telegramRequired: "Add your username so I can reply on Telegram.",
      telegramInvalid: "That doesn’t look like a Telegram username. Example: @username",
      phoneInvalid: "Enter a phone number with its country code.",
      emailInvalid: "Enter a valid email address.",
      methodRequired: "Choose how I should reply.",
      typeRequired: "Choose a project type.",
      budgetInvalid: "Choose a budget range from the list.",
      descriptionTooShort: "Write at least 20 characters about the project.",
      descriptionTooLong: "Keep it under 2,000 characters.",
    },
    errors: {
      validation: "Some fields need another look.",
      rejected: "The form could not accept this submission. Wait a few seconds and send it again.",
      duplicate: "This inquiry has already been received. There is no need to send it twice.",
      rateLimited: "You have sent several inquiries in a short time. Try again in a few minutes.",
      unavailable: "The inquiry form is not connected yet.",
      delivery: "Telegram did not accept the message. Your text is still here, so you can try again.",
      network: "No connection to the server. Check your internet and try again.",
    },
    errorTitle: "Not sent",
    errorFallback: "You can also write to me directly on Telegram.",
    successTitle: "Your inquiry is in my Telegram.",
    successBody: "I’ll reply using the contact method you chose.",
    sendAnother: "Send another inquiry",
  },
  footer: { line: "Built by Behruz Talantov in Uzbekistan.", rights: "All rights reserved.", nav: "Pages", contacts: "Contacts" },
  notFound: { title: "This page doesn’t exist.", body: "The link may be old, or the address may have a typo.", cta: "Go to the home page" },
};
