import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkChapters } from "@/components/WorkChapters";
import { WorkArtifact } from "@/components/WorkArtifact";
import { machineLearningCredential } from "@/data/public-profile";
import { education } from "@/data/personal";
import { experience } from "@/data/experience";
import "@/components/PersonalPages.css";

const description = "My path from software engineering and teaching to product management, AI, and my current work at Charles Schwab.";
export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work/" },
  openGraph: { title: "Work · Ethan Trent", url: "/work/", description, images: ["/og.png"] },
};

export default function WorkPage() {
  return (
    <article className="shell person-page">
      <header className="person-hero">
        <h1 className="person-title">Work</h1>
        <p className="person-intro">I got into product management by building software with the people who needed it.</p>
      </header>
      <div className="work-layout">
        <WorkChapters chapters={[
          ...experience.map((entry) => ({ id: entry.id, label: entry.shortName })),
          { id: "cornell-fellow", label: "Break Through Tech" },
          { id: "byui", label: "BYU–Idaho" },
        ]} />
        <div className="work-stories">
          {experience.map((entry) => (
            <section key={entry.id} id={entry.id} className="work-entry">
              <p className="person-meta">{entry.dateRange} <span>·</span> {entry.place}</p>
              <h2>{entry.company}</h2>
              <p className="work-role">{entry.role}</p>
              <div className="person-prose"><p>{entry.context}</p><p>{entry.detail}</p></div>
              {entry.featuredCaseStudy && <Link href={entry.featuredCaseStudy.href} className="text-link">{entry.featuredCaseStudy.label} <ArrowRight /></Link>}
              <div className="work-inline-art"><WorkArtifact chapter={entry.id} /></div>
            </section>
          ))}
          <section id="cornell-fellow" className="work-entry">
            <p className="person-meta">Credential</p>
            <h2>{machineLearningCredential.name}</h2>
            <p className="work-role">{machineLearningCredential.issuer}</p>
          </section>
          <section id="byui" className="work-entry">
            <p className="person-meta">Education <span>·</span> Rexburg, Idaho</p>
            <h2>{education.school}</h2>
            <p className="work-role">{education.degree}</p>
            <div className="person-prose">
              <p>I built a campus support prototype and founded a technical interview club. The club gave me two semesters of practice designing workshops around the questions people brought into the room.</p>
            </div>
            <Link href="/projects/coding-interviews/" className="text-link">The Coding Interviews club <ArrowRight /></Link>
            <div className="work-inline-art"><WorkArtifact chapter="byui" /></div>
          </section>
        </div>
      </div>
    </article>
  );
}
