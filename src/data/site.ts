import { publicProfile } from "./public-profile";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://ethantrent.github.io";

export const siteConfig = {
  ...publicProfile,
  title: "Ethan Trent · Product, software, and life outside work",
  description:
    "Ethan Trent’s personal portfolio. Product work at Charles Schwab, software projects, experiments with AI, and life in Dallas–Fort Worth.",
  lastUpdated: "December 2026",
  social: {
    linkedin: publicProfile.linkedin,
    github: publicProfile.github,
    twitter: "",
  },
  resumePath: "/Ethan_Trent_Resume.pdf",
  resumeLabel: "Download résumé (PDF)",
  askEthanApiUrl: "https://ask-ethan.neat-fang.workers.dev",
  profilePhoto: {
    primarySrc: "/portraits/trentet-960.webp",
    alt: "Ethan Trent smiling and looking to the side",
    fallbackSrc: "/profile-mark.svg",
  },
  seoPages: {
    about:
      "About Ethan Trent: gaming, an interest in physical therapy, programming, and a career in product management.",
    experience:
      "Ethan Trent’s experience at Charles Schwab, Cornell Tech × Break Through Tech, ICS, and MadisonTek.",
    projects:
      "AuditAI, the BYU–I Support Agent prototype, U2, and Coding Interviews: individual contributions and qualified outcomes, plus public code to explore.",
    skills:
      "AI product judgment, developer platforms, evaluation and security, and technical teaching, with examples to explore.",
    contact:
      "Connect with Ethan Trent about AI, product work, and relevant professional opportunities. Currently at Charles Schwab in Dallas.",
    privacy:
      "How this portfolio handles contact submissions and optional assistant questions.",
    writing:
      "Notes on assistant requirements, human handoff, and evaluating internal AI tools.",
  },
  pageIntros: {
    contact:
      "I’d love to hear what you’re working on. I’m always up for exchanging ideas about product work, building software, and learning about AI.",
    projects:
      "Internal AI tools, a campus support prototype, product work with a founder, and a peer-learning community. Each account explains my contribution and the limits of its results.",
    writing:
      "Short notes on assistant requirements, handoff, and evaluation, drawing on the projects here.",
  },
} as const;
