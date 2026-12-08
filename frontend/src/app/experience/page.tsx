import type { Metadata } from "next";
import ExperiencePageClient from "./ExperiencePageClient";

export const metadata: Metadata = {
  title: "Experience | Siam Sheikh",
  description: "Professional experience and career journey of Siam Sheikh.",
};

export default function ExperiencePage() {
  return <ExperiencePageClient />;
}
