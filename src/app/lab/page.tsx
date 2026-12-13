import { NewTabLink } from "@/components/NewTabLink";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { labEntries, labIntroduction } from "@/data/lab";
import { publicPath } from "@/lib/publicPath";
import "../projects/collection.css";

const description = "Ethan Trent’s small software experiments, including a Connect Four learning agent and a volunteer signup prototype.";
export const metadata: Metadata = {
  title: "Lab",
  description,
  alternates: { canonical: "/lab/" },
  openGraph: { title: "Lab · Ethan Trent", description, url: "/lab/", images: ["/og.png"] },
};

export default function LabPage() {
  return (
    <div className="shell collection-page">
      <header className="collection-head">
        <h1>Lab</h1>
        <p>{labIntroduction}</p>
      </header>
      {labEntries.map((entry, index) => (
        <article className="lab-entry" key={entry.id} id={entry.id}>
          <div className="lab-copy">
            <p className="collection-meta">{entry.medium} · {entry.year}</p>
            <h2>{entry.title}</h2>
            <p>{entry.body}</p><p>{entry.finding}</p>
            {(entry.demo || entry.source) && <div className="lab-links">
              {entry.demo && <NewTabLink className="collection-link" href={entry.demo}>Open the demo <ArrowUpRight aria-hidden="true" size={15}/></NewTabLink>}
              {entry.source && <NewTabLink className="collection-link" href={entry.source}>Explore the code <ArrowUpRight aria-hidden="true" size={15}/></NewTabLink>}
            </div>}
          </div>
          <figure className="lab-visual">
            <NewTabLink href={publicPath(entry.visual.src)} aria-label={`Open the full-size image for ${entry.title}`}>
              <Image loading={index === 0 ? "eager" : "lazy"} src={publicPath(entry.visual.src)} alt={entry.visual.alt} width={entry.visual.width} height={entry.visual.height} sizes="(max-width: 760px) 100vw, 600px" />
            </NewTabLink>
            <figcaption>{entry.visual.caption}</figcaption>
          </figure>
        </article>
      ))}
    </div>
  );
}
