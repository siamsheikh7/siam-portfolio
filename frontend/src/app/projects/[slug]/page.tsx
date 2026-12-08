import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectDetailClient from "./ProjectDetailClient";

export const metadata: Metadata = {
  title: "Project Details | Siam Sheikh",
  description: "View project details, features, and technology stack.",
};

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailClient slug={slug} />;
}

function ProjectDetailLoading() {
  return (
    <main className="min-h-screen bg-[#F5F5F5]">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
        <div className="h-96 animate-pulse rounded-2xl bg-white/50" />
      </div>
    </main>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailLoading />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
