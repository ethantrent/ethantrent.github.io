import { NewTabLink } from "@/components/NewTabLink";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { lifeChapters } from "@/data/personal";
import "@/components/PersonalPages.css";

const description = "Games, training, and making videos as TrentET. A little about my life outside product work.";
export const metadata: Metadata = {
  title: "Life outside work",
  description,
  alternates: { canonical: "/life/" },
  openGraph: { title: "Life outside work · Ethan Trent", url: "/life/", description, images: ["/og.png"] },
};

export default function LifePage() {
  return (
    <article className="shell person-page">
      <header className="person-hero">
        <h1 className="person-title">Life outside work</h1>
        <p className="person-intro">On my own time, you’ll usually find me lifting, playing games with friends, or trying out a piece of tech.</p>
      </header>
      <div className="person-series">
        {lifeChapters.map((chapter) => (
          <section key={chapter.title} className="person-chapter">
            <h2>{chapter.title}</h2>
            <div className="person-prose">
              {chapter.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {"link" in chapter && <NewTabLink className="text-link" href={chapter.link.href}>{chapter.link.label} <ArrowUpRight /></NewTabLink>}
            </div>
          </section>
        ))}
      </div>
      <Link href="/about/" className="text-link">More about me <ArrowRight /></Link>
    </article>
  );
}
