import { VercelSync } from "../models/VercelSync.model.js";
import { Project } from "../models/Project.model.js";
import { env } from "../config/env.js";

interface VercelProject {
  id: string;
  name: string;
  production: {
    url?: string;
    target?: string;
    readyState?: string;
    createdAt?: string;
    updatedAt?: string;
  };
  latestDeployment?: {
    url?: string;
    state?: string;
    createdAt?: string;
  };
  gitRepository?: {
    org?: string;
    repo?: string;
    type?: string;
  };
  framework?: string;
}

export const vercelService = {
  getHeaders() {
    const token = env.VERCEL_TOKEN;
    const teamId = env.VERCEL_TEAM_ID;

    if (!token) {
      throw new Error("VERCEL_TOKEN is not configured");
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    if (teamId) {
      headers["vercel-team-id"] = teamId;
    }

    return headers;
  },

  async fetchProjects() {
    const headers = this.getHeaders();
    const teamParam = env.VERCEL_TEAM_ID ? `?teamId=${env.VERCEL_TEAM_ID}` : "";

    const response = await fetch(`https://api.vercel.com/v10/projects${teamParam}`, {
      headers: headers as HeadersInit,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Vercel API authentication failed");
      }
      throw new Error(`Vercel API error: ${response.status}`);
    }

    const data = await response.json();
    return data.projects || [];
  },

  async sync() {
    const projects = await this.fetchProjects();
    const results = { created: 0, updated: 0 };

    for (const project of projects) {
      const prod = project.production || {};
      const latest = project.latestDeployment || {};

      const syncData = {
        projectId: project.id,
        name: project.name,
        productionUrl: prod.url,
        deploymentUrl: latest.url || prod.url,
        githubRepo: project.gitRepository ? `${project.gitRepository.org || ""}/${project.gitRepository.repo || ""}` : undefined,
        framework: project.framework,
        status: (prod.readyState === "READY" ? "ready" : prod.readyState === "BUILDING" ? "building" : "error") as "ready" | "building" | "error",
        createdAt: prod.createdAt ? new Date(prod.createdAt) : new Date(),
        updatedAt: prod.updatedAt ? new Date(prod.updatedAt) : new Date(),
        syncedAt: new Date(),
      };

      const existing = await VercelSync.findOne({ projectId: project.id });
      if (existing) {
        await VercelSync.findByIdAndUpdate(existing._id, syncData);
        results.updated++;
      } else {
        await VercelSync.create(syncData);
        results.created++;
      }
    }

    // Match Vercel projects with GitHub-sourced projects
    const githubSyncs = await (await import("../models/GitHubSync.model.js")).GitHubSync.find({});

    for (const project of projects) {
      const repoName = project.gitRepository?.repo;
      if (!repoName) continue;

      const slug = repoName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

      const existingProject = await Project.findOne({ slug });
      if (!existingProject) {
        await Project.create({
          title: project.name,
          slug,
          description: `Deployed on Vercel`,
          category: "Full-Stack",
          technologies: project.framework ? [project.framework] : [],
          liveUrl: prodUrl(project.production),
          vercelProjectId: project.id,
          vercelDeploymentUrl: prodUrl(project.production),
          vercelDeploymentStatus: (project.production?.readyState === "READY" ? "ready" : "error") as "ready" | "building" | "error",
          published: false,
          featured: false,
          homepage: false,
        });
        results.created++;
      }
    }

    return results;
  },
};

function prodUrl(prod: { url?: string } | undefined): string | undefined {
  if (!prod?.url) return undefined;
  return prod.url.startsWith("http") ? prod.url : `https://${prod.url}`;
}
