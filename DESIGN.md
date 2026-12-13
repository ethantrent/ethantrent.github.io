# Ethan Trent’s portfolio design

The first view pairs Ethan’s name with a real portrait and the experience that first drew him to building. The next section introduces a product decision visitors can inspect. Longer experiences and technical details have their own pages.

## Type and color

Geist is the reading and interface face. Instrument Serif regular sets editorial headings, with italic reserved for the name, monogram and short pieces of emphasis. Self-hosted Latin WOFF2 files and their SIL licenses live beside the root layout. The static build can run without a font-service connection.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F8F7F4` | `#171B1E` |
| Main text | `#17191C` | `#F3F1EA` |
| Secondary text | `#565F65` | `#B3BDC0` |
| Links and emphasis | `#426079` | `#ADCDE4` |
| Sage accent | `#627665` | `#ACBFAC` |
| Secondary surface | `#E6E3DD` | `#293136` |
| Dividers | `#CFCEC6` | `#444D50` |

The browser’s color preference sets the first view. The header control applies a visitor override before the next page paints and stores it on the device. Figures retain their original colors. Theme-specific surrounds and captions maintain legibility.

## Page composition

- The shared shell is 90% of the viewport up to 1160px, with 20px side margins on phones. Body copy stays near 60–68 characters per line. Fluid type and section spacing respond to available width.
- The homepage alternates a name-and-portrait composition, the BYU–I interface, two shorter product accounts, a career story next to a dated Now excerpt, and a list of essays. A restrained mat frames the real photograph. The contact invitation closes the main reading sequence.
- Work uses chapter links in the left column and the career narrative on the right. The active U2 and campus chapters show an associated product artifact. On smaller screens the figure follows its story. With scripting unavailable the figures remain in the document.
- Projects leads with an original illustration of Cravyr’s implemented save flow. Each case supports sections, source links, optional images, outcome limits, and stable in-page headings. The Lab pairs the experiment with an actual figure or demo capture.
- Notes prioritizes the essay title, original publication date, revision date when present, a narrow text column, and related work. Life uses typed first-person passages until additional photography is available. The printable résumé uses one US Letter page and active contact links.

## Interactions and accessibility

Use native links for navigation and downloads. The first keyboard stop is the skip link. Navigation, theme, and dialog controls have visible focus states. On mobile the menu supports Escape and restores focus to its trigger. An image opens through a real link, enhanced with an optional keyboard-accessible viewer, zoom, and an original-size download. The contact form announces success or error and retains text after failure.

Keep scroll native and keep all copy visible on initial render. Reduced-motion preferences suppress smooth scrolling and transition effects. Verify focus return, narrowly wrapped text, screen-reader headings, source-order reading, and desktop and mobile palettes when changing these patterns.

## Reference decisions

The discovery review used Chrome at 1440×900 and 390×844. Binil’s short opening establishes several sides of one person, Natsha pairs career chapters with product visuals, and Kevin captions product evidence and explains ownership. This portfolio uses original layouts, copy and code. The linked Binil repository is a Create React App fork with no declared license, while the live site serves Next.js. [Binil](https://www.thegr8binil.me/) · [Repository](https://github.com/thegr8binil/Developer-Portfolio) · [Natsha](https://natsha.me/) · [Kevin Astuhuaman](https://portfolio.kevinastuhuaman.com/)
