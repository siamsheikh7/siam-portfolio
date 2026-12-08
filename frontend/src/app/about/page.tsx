import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About | Siam Sheikh",
  description: "Learn about Siam Sheikh — a creative full-stack developer with 5+ years of experience building modern digital experiences.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
