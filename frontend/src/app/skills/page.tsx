import type { Metadata } from "next";
import SkillsPageClient from "./SkillsPageClient";

export const metadata: Metadata = {
  title: "Skills | Siam Sheikh",
  description: "Technologies and tools I work with.",
};

export default function SkillsPage() {
  return <SkillsPageClient />;
}
