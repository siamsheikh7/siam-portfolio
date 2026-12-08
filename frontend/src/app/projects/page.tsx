import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects | Siam Sheikh",
  description: "Explore my portfolio of projects — web applications, AI platforms, and digital experiences.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
