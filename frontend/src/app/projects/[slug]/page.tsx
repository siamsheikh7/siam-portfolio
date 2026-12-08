import type { Metadata } from "next";
import ProjectDetailClient from "./ProjectDetailClient";

export const metadata: Metadata = {
  title: "Project Details | Siam Sheikh",
  description: "View project details, features, and technology stack.",
};

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetailClient slug={slug} />;
}
