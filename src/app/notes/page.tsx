import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writingPosts, formatPostDate, notesIntroduction } from "@/data/writing";
import "../projects/collection.css";

const description = "Ethan Trent’s notes on assistant requirements, human handoff, and evaluating AI tools.";
export const metadata: Metadata = {
  title: "Notes",
  description,
  alternates: { canonical: "/notes/" },
  openGraph: { title: "Notes · Ethan Trent", description, url: "/notes/", images: ["/og.png"] },
};

export default function NotesPage() {
  const posts = [...writingPosts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="shell collection-page">
      <header className="collection-head">
        <h1>Notes</h1>
        <p>{notesIntroduction}</p>
      </header>
      <div className="notes-list">
        {posts.map((post) => (
          <article key={post.slug} className="note-index-row">
            <time className="collection-meta" dateTime={post.date}>{formatPostDate(post.date)}</time>
            <div><h2><Link href={`/notes/${post.slug}/`}>{post.title}<ArrowUpRight aria-hidden="true" size={21}/></Link></h2><p>{post.excerpt}</p></div>
          </article>
        ))}
      </div>
    </div>
  );
}
