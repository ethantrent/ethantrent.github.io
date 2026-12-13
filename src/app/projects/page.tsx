import { NewTabLink } from "@/components/NewTabLink";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { earlierProjects, getProject, projectCollection } from "@/data/projects";
import { publicCode } from "@/data/public-code";
import { publicPath } from "@/lib/publicPath";
import "./collection.css";

const cravyr = getProject("cravyr");
const campus = getProject("byui-chatbot");
const { description } = projectCollection;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: { title: "Projects · Ethan Trent", description, url: "/projects/", images: ["/og.png"] },
};

export default function ProjectsPage() {
  return (
    <div className="shell collection-page">
      <header className="collection-head">
        <h1>Projects</h1>
        <p>{projectCollection.introduction}</p>
      </header>
      <article className="project-spread" data-project={cravyr.id}>
        <div className="project-spread-copy">
          <p className="collection-meta">{cravyr.category} · {cravyr.year}</p>
          <h2><Link href={cravyr.href}>{cravyr.name}</Link></h2>
          <p>{projectCollection.cravyrIntroduction}</p>
          <div data-project-links><Link href={cravyr.href} className="collection-link">Inside the save flow <ArrowRight aria-hidden="true" size={16} /></Link></div>
        </div>
        <figure>
          <Link href={cravyr.href} aria-label="Explore the Cravyr case study">
            <Image loading="eager" src={publicPath("/artifacts/cravyr-save-flow.svg")} alt="Decision diagram tracing a restaurant from a swipe to the saved list." width={540} height={350} />
          </Link>
          <figcaption>The save flow in the mobile prototype.</figcaption>
        </figure>
      </article>
      <section aria-labelledby="other-cases">
        <div className="collection-divider"><h2 id="other-cases">Product and community work</h2><Link href="/work/" className="collection-link">My career <ArrowRight aria-hidden="true" size={16} /></Link></div>
        <article className="campus-spread" data-project={campus.id}>
          {campus.presentation.kind === "screenshot" && (
            <figure>
              <Link href={campus.href} aria-label="View the BYU–I Support Agent case study">
                <Image src={publicPath(campus.presentation.src)} alt={campus.presentation.alt} width={1024} height={506} sizes="(max-width: 760px) 100vw, 550px" />
              </Link>
              <figcaption>{campus.presentation.caption}</figcaption>
            </figure>
          )}
          <div>
            <p className="collection-meta">{campus.category} · {campus.year}</p>
            <h3><Link href={campus.href}>{campus.name}</Link></h3>
            <p data-contribution>{campus.contribution}</p>
            <p data-outcome>{campus.outcome}</p>
            <div data-project-links><Link href={campus.href} className="collection-link">Read the case study <ArrowRight aria-hidden="true" size={16}/></Link></div>
          </div>
        </article>
        {earlierProjects.filter((project) => project.id !== campus.id).map((project) => (
          <article className="case-index-row" data-project={project.id} key={project.id}>
            <div><p className="collection-meta">{project.category} · {project.year}</p><h3><Link href={project.href}>{project.name}</Link></h3></div>
            <p data-contribution>{project.contribution}</p>
            <div data-project-links><Link href={project.href} className="collection-link" aria-label={`Read the ${project.name} case study`}>Read case <ArrowRight aria-hidden="true" size={16}/></Link></div>
          </article>
        ))}
      </section>
      <section id="public-code" aria-labelledby="public-code-heading" className="code-directory">
        <div className="collection-divider"><h2 id="public-code-heading">Explore the code</h2><Link className="collection-link" href="/lab/">Visit the Lab <ArrowRight aria-hidden="true" size={16}/></Link></div>
        {publicCode.map((project) => (
          <div className="code-item" key={project.id}>
            <h3><NewTabLink className="collection-link" href={project.href}>{project.name} <ArrowUpRight aria-hidden="true" size={14}/></NewTabLink></h3>
            <div><p>{project.description}</p><p className="code-limits">{project.limitations}</p></div>
          </div>
        ))}
        <Link className="collection-link" href="/skills/">Capabilities with examples <ArrowRight aria-hidden="true" size={16}/></Link>
      </section>
    </div>
  );
}
