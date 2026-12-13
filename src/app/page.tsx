import { NewTabLink } from "@/components/NewTabLink";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { homeCopy } from "@/data/home";
import { now } from "@/data/now";
import { getProject } from "@/data/projects";
import { education } from "@/data/personal";
import { publicProfile } from "@/data/public-profile";
import { siteConfig, siteUrl } from "@/data/site";
import { formatPostDate, writingPosts } from "@/data/writing";
import { publicPath } from "@/lib/publicPath";
import styles from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#ethan-trent",
  name: publicProfile.name,
  url: siteUrl + "/",
  image: siteUrl + siteConfig.profilePhoto.primarySrc,
  jobTitle: publicProfile.role,
  worksFor: { "@type": "Organization", name: publicProfile.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [publicProfile.linkedin, publicProfile.github],
};

function HomeHero() {
  const portraitSourceSet = [288, 432, 704, 960]
    .map((width) => `${publicPath(`/portraits/trentet-${width}.webp`)} ${width}w`)
    .join(", ");

  return (
    <section className={`shell ${styles.hero}`} aria-labelledby="home-title">
      <div className={styles.introduction}>
        <p className={styles.kicker}><MapPin size={15} aria-hidden="true" /> {publicProfile.location}</p>
        <h1 id="home-title" className={styles.heroTitle}>
          Hi, I’m <em>Ethan Trent.</em>
        </h1>
        <p className={styles.heroCopy}>{homeCopy.intro}</p>
      </div>
      <div className={styles.portrait}>
        <div className={styles.print}>
          <picture>
            <source
              type="image/webp"
              srcSet={portraitSourceSet}
              sizes="(max-width: 640px) 45vw, (max-width: 1000px) 31vw, 325px"
            />
            <Image
              src={publicPath("/portraits/trentet-704.webp")}
              alt={siteConfig.profilePhoto.alt}
              width={704}
              height={704}
              fetchPriority="high"
              loading="eager"
              className={styles.photo}
            />
          </picture>
        </div>
      </div>
      <div className={styles.heroActions}>
        <a href="#selected-work" className={styles.primary}>
          Explore my work <ArrowDown size={16} aria-hidden="true" />
        </a>
        <div className={styles.socials}>
          <NewTabLink href={siteConfig.social.github}>GitHub <ArrowUpRight aria-hidden="true" /></NewTabLink>
          <NewTabLink href={siteConfig.social.linkedin}>LinkedIn <ArrowUpRight aria-hidden="true" /></NewTabLink>
          <Link href="/resume/">Résumé <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  const campus = getProject("byui-chatbot");
  const audit = getProject("auditai-ics");
  const billing = getProject("u2-madisontek");
  const media = campus.presentation;
  return (
    <section className={`shell ${styles.work}`} id="selected-work" aria-labelledby="work-heading">
      <header className={styles.sectionHead}>
        <h2 id="work-heading">Selected work</h2>
        <Link className={styles.inlineLink} href="/projects/">All projects <ArrowRight aria-hidden="true" /></Link>
      </header>
      <article className={styles.feature} data-project={campus.id}>
        {media.kind === "screenshot" && (
          <figure className={styles.product}>
            <Image src={publicPath(media.src)} alt={media.alt} width={1024} height={506} sizes="(max-width: 760px) 88vw, 620px" />
            <figcaption>BYU–Idaho’s institutional beta interface</figcaption>
          </figure>
        )}
        <div className={styles.featureCopy}>
          <p className={styles.projectMeta}>{campus.category} <span> / </span> {campus.year}</p>
          <h3>{campus.name}</h3>
          <p data-contribution>{homeCopy.campus.contribution}</p>
          <p data-outcome>{homeCopy.campus.outcome}</p>
          <div data-project-links><Link href={campus.href} className={styles.inlineLink}>Inside the support agent <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </article>
      <div className={styles.projectPair}>
        {[{ project: audit, copy: homeCopy.audit }, { project: billing, copy: homeCopy.billing }].map(({ project, copy }) => (
          <article key={project.id} className={styles.shortProject} data-project={project.id}>
            <p className={styles.projectMeta}>{project.category} <span> / </span> {project.year}</p>
            <div className={styles.shortTitle}>
              <h3>{project.name}</h3>
              {project.presentation.kind === "logo" && (
                <Image src={publicPath(project.presentation.src)} alt="" width={38} height={38} />
              )}
            </div>
            <p data-contribution>{copy.contribution}</p>
            <p data-outcome>{copy.outcome}</p>
            <div data-project-links><Link className={styles.inlineLink} href={project.href}>Inside {project.name} <ArrowRight aria-hidden="true" /></Link></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PersonalPages() {
  return (
    <section className={styles.personal} aria-labelledby="journey-heading">
      <div className={`shell ${styles.personalGrid}`}>
        <div className={styles.story}>
          <h2 id="journey-heading">How I got <em>here.</em></h2>
          <p>{homeCopy.journey}</p>
          <div className={styles.storyLinks}>
            <Link href="/about/" className={styles.inlineLink}>More about me <ArrowRight aria-hidden="true" /></Link>
            <Link href="/work/" className={styles.inlineLink}>My career so far <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <aside className={styles.current} aria-labelledby="currently-heading">
          <header>
            <h3 id="currently-heading">Currently</h3>
            <time dateTime={now.updated}>{formatPostDate(now.updated)}</time>
          </header>
          <dl>
            <dt>At work</dt><dd>{now.work}</dd>
            <dt>Learning</dt><dd>{now.learning}</dd>
          </dl>
          <Link href="/now/" className={styles.inlineLink}>My Now page <ArrowRight aria-hidden="true" /></Link>
        </aside>
      </div>
      <div className={`shell ${styles.life}`}>
        <h3>Outside work</h3>
        <div>
          <p>{now.outside} I share that side of my life as TrentET.</p>
          <Link href="/life/" className={styles.inlineLink}>Life beyond work <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function NotesAndContact() {
  return (
    <>
      <section className={`shell ${styles.notes}`} aria-labelledby="notes-heading">
        <header className={styles.sectionHead}>
          <h2 id="notes-heading">From my notes</h2>
          <Link href="/notes/" className={styles.inlineLink}>All notes <ArrowRight aria-hidden="true" /></Link>
        </header>
        <ul>
          {writingPosts.slice(0, 2).map((post) => (
            <li key={post.slug}>
              <Link href={`/notes/${post.slug}/`}>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <h3>{post.title}</h3>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={`shell ${styles.contact}`} aria-labelledby="contact-heading">
        <h2 id="contact-heading">Say <em>hello.</em></h2>
        <div>
          <p>{homeCopy.contact}</p>
          <a href={`mailto:${siteConfig.email}`} className={styles.inlineLink}>{siteConfig.email} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <div className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <HomeHero />
      <SelectedWork />
      <PersonalPages />
      <NotesAndContact />
    </div>
  );
}
