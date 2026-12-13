"use client";
import { NewTabLink } from "@/components/NewTabLink";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { openAskEthan } from "@/lib/askEthan";

export function Footer() {
  return <footer className="site-footer">
    <div className="shell">
      <div className="foot-grid">
        <div>
          <Link href="/" className="brand"><span aria-hidden="true" className="monogram">et</span>Ethan Trent</Link>
          <p className="foot-caption">Dallas–Fort Worth, Texas</p>
        </div>
        <nav aria-label="Explore">
          <Link href="/projects/">Projects</Link><Link href="/now/">Now</Link>
          <Link href="/life/">Life outside work</Link><Link href="/resume/">Résumé</Link>
        </nav>
        <nav aria-label="Connect">
          <Link href="/contact/">Get in touch</Link>
          <NewTabLink href={siteConfig.social.linkedin}>LinkedIn</NewTabLink><NewTabLink href={siteConfig.social.github}>GitHub</NewTabLink>
          <NewTabLink href="https://trentet.com/">TrentET</NewTabLink>
        </nav>
      </div>
      <div className="foot-legal">
        <span>© {new Date().getFullYear()} Ethan Trent</span>
        <button onClick={() => openAskEthan()}>Ask Ethan · AI assistant</button>
        <Link href="/privacy/">Privacy</Link>
      </div>
    </div>
  </footer>;
}
