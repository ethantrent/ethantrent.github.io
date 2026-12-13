/** Repository descriptions checked against the public READMEs in December 2026. */
export const publicCode = [
  {
    id: "cravyr",
    name: "Cravyr",
    href: "https://github.com/ethantrent/cravyr",
    description: "A mobile app for finding nearby restaurants and saving places to consider. The code connects an Expo/React Native client, an Express API, and shared TypeScript types.",
    limitations: "Start with the README’s code walkthrough and setup notes. Running the app requires the external services listed there.",
  },
  {
    id: "profscore",
    name: "ProfScore",
    href: "https://github.com/ethantrent/ProfScore",
    description: "A browser extension that brings professor-rating lookups into course-registration pages. The code includes page detection, GraphQL requests, and local caching.",
    limitations: "The README explains compatibility limits and how lookups leave the browser. Configured universities are not a verified compatibility guarantee.",
  },
  {
    id: "swytch",
    name: "Swytch · AI Studio team project",
    href: "https://github.com/Break-Through-Tech/Swytch-2C-predicting-job-satisfaction-from-person-job-fit",
    description: "This AI Studio team challenge examines whether person-job fit helps predict job satisfaction. The public repository includes analysis notebooks, model evaluation and a prototype web application.",
    limitations: "The repository documents team work. Individual model results and development of the prototype are credited in the team’s README.",
  },
] as const;
