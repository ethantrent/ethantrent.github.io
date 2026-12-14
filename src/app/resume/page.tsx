import { NewTabLink } from "@/components/NewTabLink";
import type { Metadata } from "next";
import { ArrowDownToLine } from "lucide-react";
import { experience } from "@/data/experience";
import { education } from "@/data/personal";
import { machineLearningCredential, publicProfile } from "@/data/public-profile";
import { publicPath } from "@/lib/publicPath";
import "./resume.css";

const description = "Ethan Trent’s résumé covering product management, software development, AI coursework, and education.";
export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume/" },
  openGraph: { title: "Résumé · Ethan Trent", url: "/resume/", description, images: ["/og.png"] },
};

export default function ResumePage() {
  return (
    <article className="shell resume-sheet">
      <header className="resume-head">
        <p className="resume-label">Résumé</p>
        <h1>Ethan Trent</h1>
        <p className="resume-deck">Product management · Software engineering</p>
        <p className="resume-location">Dallas–Fort Worth, Texas</p>
        <div className="resume-contact">
          <a href={`mailto:${publicProfile.email}`}>{publicProfile.email}</a>
          <NewTabLink href={publicProfile.github}>github.com/ethantrent</NewTabLink>
          <NewTabLink href={publicProfile.linkedin}>linkedin.com/in/ethantrent</NewTabLink>
        </div>
        <a href={publicPath("/Ethan_Trent_Resume.pdf")} download className="text-link resume-download">
          <ArrowDownToLine aria-hidden="true" size={17} /> Download résumé (PDF)
        </a>
      </header>
      <section className="resume-group">
        <h2>Experience</h2>
        <div className="resume-entries">
          {experience.map((entry) => (
            <section key={entry.id} className="resume-entry">
              <h3>{entry.company}</h3>
              <p className="resume-position">{entry.role} <span>·</span> {entry.dateRange}</p>
              <p>{entry.context}</p>
            </section>
          ))}
        </div>
      </section>
      <section className="resume-group">
        <h2>Selected work</h2>
        <div className="resume-entries">
          <section className="resume-entry">
            <h3>BYU–I Support Agent</h3>
            <p>Sole developer of a campus support prototype for Financial Aid, Registration, and Tech. I wrote the requirements, conversation flows, and handoff logic. The university adapted the prototype for its institutional beta.</p>
          </section>
          <section className="resume-entry">
            <h3>Coding Interviews club</h3>
            <p>Founded a peer-led technical interview group at BYU–Idaho. I organized workshops and revised the curriculum with member feedback over two semesters.</p>
          </section>
        </div>
      </section>
      <section className="resume-group">
        <h2>Education</h2>
        <div className="resume-entries">
          <div className="resume-entry"><h3>{education.school}</h3><p>{education.degree}</p></div>
          <div className="resume-entry"><h3>{machineLearningCredential.name}</h3><p>{machineLearningCredential.issuer}</p></div>
        </div>
      </section>
    </article>
  );
}
