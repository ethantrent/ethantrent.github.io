import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { now } from "@/data/now";
import "@/components/PersonalPages.css";

const description = "What I’m working on, learning, and making time for in Dallas–Fort Worth.";
export const metadata: Metadata = {
  title: "Now",
  description,
  alternates: { canonical: "/now/" },
  openGraph: { title: "Now · Ethan Trent", url: "/now/", description, images: ["/og.png"] },
};

export default function NowPage() {
  const updated = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(now.updated));
  return (
    <article className="shell person-page">
      <header className="person-hero">
        <h1 className="person-title">Now</h1>
        <p className="person-intro">What has my attention lately.</p>
        <p className="person-meta now-date">Updated <time dateTime={now.updated}>{updated}</time></p>
      </header>
      <div className="person-series">
        <section className="person-chapter">
          <h2>At work</h2>
          <div className="person-prose"><p>{now.work}</p><Link href="/work/" className="text-link">How I got here <ArrowRight /></Link></div>
        </section>
        <section className="person-chapter">
          <h2>On my desk</h2>
          <div className="person-prose">
            <p>{now.learning}</p>
            <p>I’m also interested in what it takes for a team to adopt an AI tool. I want to understand both how the tool works and how people decide they can trust it.</p>
            <Link href="/lab/" className="text-link">My experiments <ArrowRight /></Link>
          </div>
        </section>
        <section className="person-chapter">
          <h2>After hours</h2>
          <div className="person-prose"><p>{now.outside}</p><Link href="/life/" className="text-link">Life outside work <ArrowRight /></Link></div>
        </section>
      </div>
    </article>
  );
}
