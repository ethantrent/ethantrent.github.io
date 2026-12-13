import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatPostDate, getPostBySlug, readTimeMinutes, writingPosts } from "@/data/writing";
import { siteUrl } from "@/data/site";
import { getProject } from "@/data/projects";
import "../../projects/collection.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return writingPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();
  const path = `/notes/${post.slug}/`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: path },
    openGraph: {
      url: path, images: ["/og.png"], title: post.title, description: post.excerpt,
      type: "article", publishedTime: post.date, modifiedTime: post.updatedDate,
    },
  };
}

export default async function NotePage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();
  const project = post.projectId ? getProject(post.projectId) : undefined;
  const article = {
    "@context": "https://schema.org", "@type": "Article",
    headline: post.title, description: post.excerpt,
    author: { "@type": "Person", "@id": siteUrl + "/#ethan-trent", name: "Ethan Trent", url: siteUrl + "/about/" },
    mainEntityOfPage: siteUrl + `/notes/${post.slug}/`,
    image: siteUrl + "/og.png",
    datePublished: post.date, dateModified: post.updatedDate ?? post.date,
  };
  return (
    <article className="shell note-sheet">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }}/>
      <Link className="collection-link" href="/notes/"><ArrowLeft aria-hidden="true" size={16} /> All notes</Link>
      <header>
        <p className="collection-meta">Ethan Trent <span aria-hidden="true">·</span> {readTimeMinutes(post)} min read</p>
        <h1>{post.title}</h1>
        <p className="note-deck">{post.excerpt}</p>
        <p className="note-dates">Originally published <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.updatedDate && <> · Revised <time dateTime={post.updatedDate}>{formatPostDate(post.updatedDate)}</time></>}
        </p>
      </header>
      <div className="note-body">{post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      {project && <footer><Link href={project.href} className="collection-link">Explore {project.name} <ArrowRight aria-hidden="true" size={16}/></Link></footer>}
    </article>
  );
}
