import { machineLearningCredential } from "./public-profile";

export const education = {
  school: "Brigham Young University–Idaho",
  degree: "B.S. in Software Engineering",
};

export const aboutChapters = [
  {
    title: "The class that changed my plans",
    paragraphs: [
      "I went into college thinking about physical therapy. Exercise and sports nutrition were already part of my life, so it seemed like a natural direction. Then I took an introductory programming class. I enjoyed it enough to change what I wanted to study.",
      "I graduated from BYU–Idaho with a bachelor’s degree in Software Engineering. Along the way I became interested in how people decide what to build as well as how to write the code.",
    ],
  },
  {
    title: "Learning with other people",
    paragraphs: [
      "At BYU–Idaho I founded a technical interview club. I organized the workshops, but the members helped shape what we practiced. I revised the curriculum using their feedback over two semesters.",
      "Working directly with the founder at MadisonTek gave me a different version of that experience. With U2 we could look at a working prototype together, talk through a requirement, and decide what needed to change.",
    ],
    link: { href: "/projects/coding-interviews/", label: "The Coding Interviews club" },
  },
  {
    title: "The next set of questions",
    paragraphs: [
      "These days I work in product management at Charles Schwab. I’m especially curious about where an AI assistant is useful, how someone can judge the answer it gives them, and when it should offer a path to another person.",
      `I earned the ${machineLearningCredential.name} through ${machineLearningCredential.issuer}. I’d like to keep working at the intersection of product and AI. That means learning more about the technology and getting better at asking the people using it what they actually need.`,
    ],
    link: { href: "/now/", label: "What I’m focused on now" },
  },
] as const;

export const lifeChapters = [
  {
    title: "From a Nintendo DS to building a PC",
    paragraphs: [
      "I grew up on the Nintendo DS and Wii, played on Xbox and PlayStation, and eventually built my own gaming PC. Gaming gave me a reason to learn how the machine worked long before I thought about working in software.",
      "I started streaming on Twitch in 2023 and earned Affiliate. I’ve also spent time leading and taking part in esports communities. I still spend time playing games with friends.",
    ],
  },
  {
    title: "Time in the gym",
    paragraphs: [
      "I lift and I’m interested in sports nutrition. For a while I thought that interest would lead me to a career in physical therapy. My plans changed, but training stayed part of my life.",
    ],
  },
  {
    title: "Making things as TrentET",
    paragraphs: [
      "TrentET is where I share the creator side of my life. It started with gaming and now includes training and the technology I enjoy trying. I share gaming clips and videos about training on my channels.",
    ],
    link: { href: "https://trentet.com/", label: "Visit TrentET" },
  },
] as const;
