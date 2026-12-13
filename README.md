# Ethan Trent’s portfolio

[Visit my portfolio](https://ethantrent.github.io/) for product case studies, independent software, and notes on what I learned building them. This repository contains the Next.js and TypeScript source for the site.

## Explore the work

- [BYU–Idaho Support Agent](https://ethantrent.github.io/projects/byui-chatbot/) follows the campus support prototype I built. I wrote the conversation flows and escalation rules. BYU–Idaho adapted the prototype for its institutional beta.
- [U2](https://ethantrent.github.io/projects/u2/) describes how I worked directly with MadisonTek’s founder on requirements as U2’s sole developer. [AuditAI](https://ethantrent.github.io/projects/auditai/) covers a team effort where I supported discovery, coordination, and rollout.
- [Cravyr](https://github.com/ethantrent/cravyr) and [ProfScore](https://github.com/ethantrent/ProfScore) have public source you can inspect. Cravyr pairs a mobile restaurant-discovery interface with an API. ProfScore brings professor-rating lookups into course registration.

![BYU–Idaho institutional beta showing Financial Aid, Registration, and Live Agent options](public/artifacts/byui-support-agent-ui.png)

*Opening screen of the university’s login-required beta. Students can choose a suggested question or ask for a live representative.*

## Explore the implementation

The [case-study data](src/data/case-studies.ts) records contributions, supporting material, and limits on the evidence. The [page templates](src/app) turn those records into a static site on GitHub Pages. An optional [portfolio assistant](workers/ask-ethan/README.md) runs separately. The [browser tests](tests/recruiter.spec.ts) exercise keyboard navigation, image viewing, and case studies with JavaScript disabled.

The separate [portfolio repository](https://github.com/ethantrent/portfolio) is an archived mirror. My creator website lives at [TrentET.com](https://trentet.com/).

## Local development

Use Node 22 to match GitHub Actions, npm, and an installed Google Chrome for the browser checks.

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run test:e2e`. The Playwright suite starts an isolated server on port 3100 and mocks contact submissions and assistant requests.

The Next.js App Router generates static HTML, client navigation payloads, and local assets in `out/`. To inspect the export with directory-index routing, run `python3 -m http.server 4385 --bind 127.0.0.1 --directory out` on an available port. Plain anchors, career chapters, case studies, contact details, and notes remain readable without JavaScript.

## Editing the site

- [CONTENT.md](CONTENT.md) maps public material to its data files, sources, verification limits, and outstanding requests for Ethan.
- [DESIGN.md](DESIGN.md) documents typography, themes, page composition, interaction, and responsive behavior.
- [VALIDATION.md](VALIDATION.md) records the release checks and remaining improvements.

Project slugs come from verified entries in `src/data/projects.ts` and their sections in `src/data/case-studies.ts`. Notes use `src/data/writing.ts`. Updating `src/data/now.ts` changes both the homepage and the Now page. Set its date when the content changes.

For résumé revisions, edit the shared professional facts and the printable résumé page, start the site locally, then run `node scripts/export-resume.mjs http://127.0.0.1:3000/`. This regenerates the tracked download at its established URL. Build again to include the PDF in the export.

## Deployment and settings

The [existing Pages workflow](.github/workflows/deploy.yml) publishes pushes to `main` and manual dispatches. Review this redesign locally on `redesign/personal-portfolio` and obtain Ethan’s approval before merge or deployment. The optional [Ask Ethan Worker](workers/ask-ethan/README.md) has a separate release.

| Build-time setting | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL. Defaults to the GitHub Pages user site. |
| `GITHUB_PAGES_BASE_PATH`, `NEXT_PUBLIC_BASE_PATH` | Matching route and asset prefixes for a project-site build. Leave unset at the user-site root. |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Enables the existing contact form. Direct email and LinkedIn are available independently. |
| `NEXT_PUBLIC_ASK_ETHAN_API_URL` | Overrides the existing assistant endpoint. Set to an empty string for the contact-only fallback. |

All `NEXT_PUBLIC_*` values are public. Provider credentials belong in the Worker’s secret store. The site has no analytics or visitor accounts.
