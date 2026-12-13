import type { Metadata } from "next";
import WorkPage, { metadata as workMetadata } from "../work/page";

export const metadata: Metadata = {
  ...workMetadata,
  alternates: { canonical: "/work/" },
  robots: { index: false, follow: true },
};

// GitHub Pages serves the complete career page at the original URL as well.
export default WorkPage;
