import { notFound } from "next/navigation";
import { use } from "react";
import { getProjectBySlug, projects } from "@/data/projects";
import CaseStudyLayout from "@/components/work/CaseStudyLayout";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Karthick Suresh`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Karthick Suresh`,
      description: project.description,
    },
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function CaseStudyPage({ params }: PageProps) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <CaseStudyLayout project={project} />
      <Footer />
    </>
  );
}
