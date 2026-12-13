# Redesign validation

Completed December 13, 2026 on the local review branch `redesign/personal-portfolio`. The starting production commit was `d08e620`. Checks used the GitHub Pages static export and the repository’s local test server. GitHub Pages and the optional assistant Worker each require separate approval before release.

## Build, content and links

| Check | Result |
| --- | --- |
| ESLint, TypeScript and production build | Passed with Next.js 16.5.1. The export includes 31 HTML documents, counting compatibility and error pages. |
| Project-site compatibility | A separate Node 22.24.0 production build passed with a GitHub Pages subpath. Checked the canonical URLs, Person and Article JSON-LD, Next assets and résumé download under that prefix. |
| Playwright | 57 tests passed, including Worker contract tests, contact success and failure with mock endpoints, keyboard access, reduced motion and case-study image controls. |
| Dependency audit | Zero npm advisories in the site’s resolved dependency tree after updating Next.js, React and lockfile dependencies. |
| Export crawl | Checked 1,566 internal file, image, asset and link references, including 67 distinct fragment destinations. All resolved in the export. The local preview redirects the literal `/404.html` to its directory version. |
| External links | Eleven of twelve distinct external destinations returned HTTP 200 after redirects. The campus beta reached its sign-in page. LinkedIn returned 999 to automated requests, so the existing owner-published profile URL is retained with that verification limit. |
| Structured data | Verified one Person record on Home and Article records on all three canonical notes. The sitemap uses the new canonical paths and excludes retired cases. |
| Résumé | One tagged US Letter page. Poppler rendering was inspected visually. All 201 visible words in the print layout match the PDF text in reading order after whitespace normalization. The established download URL serves the replacement. |

The contact form and model providers were tested with mock responses. No real message was submitted. The review export offers direct email and LinkedIn because the local build has no production Formspree ID.

## Accessibility and responsive behavior

- Recorded layouts at 375, 768, 1024 and 1440 CSS pixels across the route set. Additional checks exercised the homepage and personal pages down to 320 pixels.
- Ran axe against Home, Work, Lab, Projects/Cravyr, Projects/BYU–I, Notes, Résumé and Contact on the production export. All 16 desktop-light and mobile-dark combinations had zero flagged WCAG A/AA violations and no horizontal overflow. Automated checks cover a subset of WCAG 2.2 AA.
- Verified native 200% Chrome zoom at 1440- and 640-pixel window widths. The CSS viewport measured 720 and 320 pixels respectively, with device pixel ratio 2. Home, Work and the BYU–I case reflowed. Keyboard menu and image-viewer controls remained usable at both sizes.
- Verified keyboard operation of the contact form and assistant dialog, including return focus when the dialog closes. Reduced-motion mode preserves access to every control. On Work, chapter selection tracks reading position, mobile figures sit below their stories, and disabling JavaScript preserves all career links and both figures. Legacy article URLs and the original-image fallback work with scripting disabled.
- Checked the saved theme across routes and reviewed the homepage, case images, article layout and one-page résumé visually in Chrome. Device emulation and browser resizing were used for mobile checks.

## Lighthouse

Mobile Lighthouse 13.8.0, Chrome 158, default simulated throttling, local static HTTP server. The table reports the median-performance run of three sequential cold runs per page, measured after the browser acceptance suite finished. Scores describe this machine and export. Production network and field interaction data are outside these measurements.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 | 100 | 100 | 100 | 0.9 s | 0 | 10 ms |
| Work | 100 | 100 | 100 | 100 | 0.9 s | 0.025 | 10 ms |
| BYU–I case | 100 | 100 | 100 | 100 | 0.9 s | 0 | 30 ms |

The first concurrent homepage run recorded a performance score of 71 while the browser suite and accessibility scans were active. The repeated measurements isolate that source of variation. An INP field value requires real visitor interactions.

## Remaining improvements

1. Ethan’s final copy and résumé review, then an explicit release decision. If approved, use the existing Pages workflow and separately release the revised Worker context. Recheck production contact behavior and live links after release.
2. Add owner-supplied candid photos with captions and a specific esports or community story. Introduce Uses after Ethan supplies the tools he actually uses.
3. Restore the Connect Four repository link when a working public URL is available. The Lab figure is available locally. Add a verified Cravyr interface capture when available.

The content inventory includes detailed sourcing and the requested materials. Local screenshots, browser reports, link results, zoom evidence and raw Lighthouse JSON are retained in the ignored `review/` directory. [Content inventory](CONTENT.md)
