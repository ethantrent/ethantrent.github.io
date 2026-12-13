import { NewTabLink } from "@/components/NewTabLink";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { aboutChapters } from "@/data/personal";
import { publicProfile } from "@/data/public-profile";
import { siteConfig } from "@/data/site";
import { publicPath } from "@/lib/publicPath";
import "./PersonalPages.css";

export function AboutSection() {
  return (
    <article className="shell person-page">
      <header className="person-hero about-hero">
        <div>
          <h1 className="person-title">About me</h1>
          <p className="person-intro">I’m Ethan. Before I wrote software, I was a kid who liked video games enough to build his own PC.</p>
          <p className="person-deck">Today I live in the Dallas–Fort Worth area, work in product management, and still make time for games and the gym.</p>
          <div className="person-links">
            <Link href="/life/" className="text-link">Life outside work <ArrowRight /></Link>
            <NewTabLink href={publicProfile.linkedin} className="text-link">LinkedIn <ArrowUpRight /></NewTabLink>
          </div>
        </div>
        <figure className="about-portrait">
          {/* Static Pages export uses pre-sized portrait files in place of an image server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={publicPath("/portraits/trentet-432.webp")}
            srcSet={`${publicPath("/portraits/trentet-288.webp")} 288w, ${publicPath("/portraits/trentet-432.webp")} 432w, ${publicPath("/portraits/trentet-704.webp")} 704w`}
            sizes="(max-width: 719px) 232px, 320px" width="432" height="432"
            fetchPriority="high" decoding="async" alt={siteConfig.profilePhoto.alt} />
        </figure>
      </header>
      <div className="person-series">
        {aboutChapters.map((chapter) => (
          <section key={chapter.title} className="person-chapter">
            <h2>{chapter.title}</h2>
            <div className="person-prose">
              {chapter.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {"link" in chapter && <Link className="text-link" href={chapter.link.href}>{chapter.link.label} <ArrowRight /></Link>}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
