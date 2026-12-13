type LabEntry = {
  id: string;
  title: string;
  medium: string;
  year: string;
  body: string;
  finding: string;
  source?: string;
  demo?: string;
  visual: { src: string; alt: string; width: number; height: number; caption: string };
};

export const labEntries: LabEntry[] = [
  {
    id: "connect-four",
    title: "Teaching an agent Connect Four",
    medium: "Reinforcement learning",
    year: "2025",
    body: "I used Connect Four as a small world for trying Q-learning. The agent records a value for a board position and a possible move, plays against a random opponent, and updates those values as games finish.",
    finding: "The saved run was uneven. As exploration fell, the win rate against the random opponent continued to move up and down. The curve describes this run against a random opponent.",
    visual: {
      src: "/artifacts/connect-four-training.webp",
      alt: "Four graphs from a training run. Exploration falls quickly, while win rate and average reward fluctuate.",
      width: 1050, height: 873,
      caption: "Training history saved with the September 2025 experiment.",
    },
  },
  {
    id: "riverbend",
    title: "Signing up for a volunteer shift",
    medium: "Interface prototype",
    year: "2026",
    body: "Riverbend is a one-page volunteer signup demo. I used sample shifts to explore how someone might choose a time, check the age requirements and see whether a spot is open.",
    finding: "The demo updates capacity and can display a weather notice. The public version keeps signups in memory. Its reminder copy is part of the prototype.",
    source: "https://github.com/ethantrent/riverbend-volunteer-demo",
    demo: "https://ethantrent.github.io/riverbend-volunteer-demo/",
    visual: {
      src: "/artifacts/riverbend-shifts.webp",
      alt: "Riverbend’s sample shift list with times, age requirements, capacity and signup buttons.",
      width: 1000, height: 730,
      caption: "The public demo showing its fictional shifts before signup.",
    },
  },
];

export const labIntroduction = "Small experiments where I can follow a question and see what happens. Here are two you can look inside.";
