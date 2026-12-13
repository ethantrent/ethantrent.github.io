import type { ExperienceEntry } from "../types";
import { publicProfile } from "./public-profile";
import { getProject } from "./projects";

export const experience = [
  {
    id: "schwab-pm",
    shortName: "Charles Schwab",
    role: publicProfile.role,
    company: publicProfile.company,
    dateRange: `${publicProfile.currentSince} – present`,
    place: "Westlake, Texas",
    context: "I work in product management on the Assistants & Search team at Charles Schwab.",
    detail: "I came to this role after building a campus support prototype and working with an audit team on internal AI tools. Those experiences are where I can share the decisions I made and the things I’d do differently.",
    bullets: [],
    featuredCaseStudy: { href: "/projects/byui-chatbot/", label: "My campus support prototype" },
  },
  {
    id: "cornell-fellow",
    shortName: "Break Through Tech",
    role: "AI Fellow",
    company: "Cornell Tech × Break Through Tech",
    dateRange: "May 2026 – April 2027 (scheduled)",
    place: "Remote",
    context: "The fellowship combines machine-learning coursework with an industry AI Studio challenge. I earned the Machine Learning Foundations certificate.",
    detail: "Our AI Studio team’s challenge asks whether the fit between a person and a job helps explain job satisfaction. Working through questions like this is part of how I’m building my technical foundation for AI product work.",
    bullets: [],
  },
  {
    id: "ics-pm",
    shortName: "ICS",
    role: "Project management intern",
    company: "Information and Communication Services",
    dateRange: "January – May 2026",
    place: "Riverton, Utah",
    context: "I supported an AWS financial-audit platform migration and helped take six internal AI agents from discovery into operational use.",
    detail: "I worked with the Audit team to understand which tasks repeated, coordinated with the people doing the work, and supported rollout. People still reviewed the agents’ output. On a similar project I’d agree on representative tasks and what a reviewer should check earlier in discovery.",
    bullets: [],
    featuredCaseStudy: { href: getProject("auditai-ics").href, label: "How we approached AuditAI" },
  },
  {
    id: "madisontek",
    shortName: "MadisonTek",
    role: "Software developer intern",
    company: "MadisonTek",
    dateRange: "July – December 2025",
    place: "Rexburg, Idaho",
    context: "I was the sole developer for U2, a property-management and utility-billing product, and handled product requirements directly with MadisonTek’s founder.",
    detail: "Putting a working prototype in front of the founder gave us something specific to discuss. My paid internship ended in December 2025 and I continued working on the project into 2026.",
    bullets: [],
    featuredCaseStudy: { href: getProject("u2-madisontek").href, label: "Building U2 with the founder" },
  },
] satisfies (ExperienceEntry & { shortName: string; place: string })[];
