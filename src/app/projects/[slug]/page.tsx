import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.href.split("/")[2] }));
}

function findCase(slug: string) {
  return projects.find((project) => project.href === `/projects/${slug}/`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findCase((await params).slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.problem,
    alternates: { canonical: project.href },
    openGraph: { url: project.href, images: ["/og.png"], title: project.name, description: project.problem },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findCase((await params).slug);
  if (!project) notFound();
  return <CaseStudyLayout project={project} sections={caseStudies[project.id]} />;
}
