import { NewTabLink } from "@/components/NewTabLink";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "@/app/projects/collection.css";
import Link from "next/link";
import type { Project } from "@/types";
import type { CaseSection } from "@/data/case-studies";
import { CaseStudyArtifact } from "./CaseStudyArtifact";
import { CaseStudyContents } from "./CaseStudyContents";

export function CaseStudyLayout({
  project,
  sections,
}: {
  project: Project;
  sections: CaseSection[];
}) {
  return (
    <div className="shell case-sheet">
      <header className="case-head">
        <Link href="/projects/" className="collection-link"><ArrowLeft aria-hidden="true" size={16} /> All projects</Link>
        <p className="collection-meta case-category">{project.category} · {project.year}</p>
        <h1>{project.name}</h1>
        <p className="case-deck">{project.problem}</p>
        <dl className="case-facts">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Project status</dt><dd>{project.status}</dd></div>
          <div><dt>Central decision</dt><dd>{project.decision}</dd></div>
        </dl>
      </header>
      <div className="relative grid gap-10 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <CaseStudyContents sections={sections} />
        <article className="min-w-0">
          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="relative mb-9 border-b border-hairline pb-9 last:border-b-0"
              aria-labelledby={`${s.id}-title`}
            >
              {s.aliases.map((alias) => (
                <span
                  key={alias}
                  id={alias}
                  className="absolute top-0"
                  aria-hidden="true"
                />
              ))}
              <h2
                id={`${s.id}-title`}
                className="case-chapter-title"
              >
                {s.title}
              </h2>
              <div className="prose-copy">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.groups?.map((group) => (
                <div key={group.title} className="mt-7">
                  <h3 className="mb-4 text-xl font-medium">{group.title}</h3>
                  <div className="prose-copy">
                    {group.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              ))}
              {s.materialsNote ? (
                <p className="mt-5 max-w-[68ch] text-sm leading-relaxed text-muted" data-materials-note>
                  {s.materialsNote}
                </p>
              ) : null}
              {s.artifacts?.map((a) => (
                <CaseStudyArtifact key={a.src} artifact={a} />
              ))}
              {s.id === "results" && project.externalHref ? (
                <NewTabLink href={project.externalHref} className="text-link mt-5">
                  {project.externalCtaLabel}
                </NewTabLink>
              ) : null}
            </section>
          ))}
          <footer className="flex flex-wrap gap-x-8 border-t border-hairline pt-7">
            <Link href="/projects/" className="text-link">
              All projects <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/contact/" className="text-link">
              Contact me
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
