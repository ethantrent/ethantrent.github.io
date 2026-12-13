"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { WorkArtifact } from "./WorkArtifact";

type Chapter = { id: string; label: string };

export function WorkChapters({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function readChapter() {
      frame = 0;
      const readingLine = Math.min(180, window.innerHeight * .28);
      let current = chapters[0].id;
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= readingLine) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = chapters[chapters.length - 1].id;
      }
      setActive(current);
    }
    function queueRead() {
      if (!frame) frame = requestAnimationFrame(readChapter);
    }
    queueRead();
    window.addEventListener("scroll", queueRead, { passive: true });
    window.addEventListener("resize", queueRead);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueRead);
      window.removeEventListener("resize", queueRead);
    };
  }, [chapters]);
  return (
    <aside className="work-index" data-enhanced={active ? "true" : undefined}>
      <nav aria-label="Career chapters">
        <h2>Career chapters</h2>
        <ol>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a href={`#${chapter.id}`} aria-current={active === chapter.id ? "location" : undefined}>
                {chapter.label}<ArrowDownRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <Link href="/resume/" className="text-link">My résumé <ArrowRight /></Link>
      </nav>
      {active && <div className="work-sticky-art"><WorkArtifact chapter={active} /></div>}
    </aside>
  );
}
