import { GitHubSync } from "../models/GitHubSync.model.js";
import { Project } from "../models/Project.model.js";
import { VercelSync } from "../models/VercelSync.model.js";
import { env } from "../config/env.js";

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  clone_url: string | null;
  default_branch: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  size: number;
  topics: string[];
  pushed_at: string | null;
  updated_at: string | null;
  created_at: string | null;
  archived: boolean;
  fork: boolean;
  private: boolean;
}

interface GitHubContent {
  content: string;
  encoding: string;
  size: number;
}

export const githubService = {
  getHeaders() {
    const token = env.GITHUB_TOKEN;
    if (!token) {
      throw new Error("GITHUB_TOKEN is not configured");
    }

    return {
      Authorization: `token ${token}`,
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "siam-port-portfolio",
    };
  },

  async fetchRepos() {
    const headers = this.getHeaders();
    const repos: GitHubRepo[] = [];
    let page = 1;

    while (true) {
      const response = await fetch(
        `https://api.github.com/users/siamsheikh7/repos?per_page=100&page=${page}&sort=updated`,
        { headers: headers as HeadersInit }
      );

      if (!response.ok) {
        if (response.status === 403) {
          const reset = response.headers.get("x-ratelimit-reset");
          throw new Error(`GitHub API rate limited. Reset at ${reset}`);
        }
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const pageRepos: GitHubRepo[] = await response.json();
      if (!pageRepos.length) break;

      repos.push(...pageRepos);
      page++;

      // Respect rate limits - stop if approaching limit
      const remaining = response.headers.get("x-ratelimit-remaining");
      if (remaining && parseInt(remaining, 10) < 10) {
        break;
      }
    }

    return repos;
  },

  async fetchReadme(owner: string, repo: string) {
    try {
      const headers = this.getHeaders();
      const response = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/readme`,
        { headers: headers as HeadersInit }
      );

      if (!response.ok) return null;

      const data: GitHubContent = await response.json();
      if (data.content && data.encoding === "base64") {
        return Buffer.from(data.content, "base64").toString("utf-8");
      }
      return null;
    } catch {
      return null;
    }
  },

  async sync() {
    const repos = await this.fetchRepos();
    const results = { created: 0, updated: 0, skipped: 0 };

    for (const repo of repos) {
      if (repo.archived || repo.fork || repo.private) continue;

      const readme = await this.fetchReadme(repo.full_name.split("/")[0], repo.name);

      const syncData = {
        repoId: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description || undefined,
        htmlUrl: repo.html_url,
        cloneUrl: repo.clone_url || undefined,
        defaultBranch: repo.default_branch,
        language: repo.language || undefined,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        watchers: repo.watchers_count,
        openIssues: repo.open_issues_count,
        size: repo.size,
        topics: repo.topics,
        pushedAt: repo.pushed_at ? new Date(repo.pushed_at) : undefined,
        updatedAt: repo.updated_at ? new Date(repo.updated_at) : undefined,
        createdAtGitHub: repo.created_at ? new Date(repo.created_at) : undefined,
        archived: repo.archived,
        fork: repo.fork,
        private: repo.private,
        readme: readme || undefined,
        syncedAt: new Date(),
      };

      const existing = await GitHubSync.findOne({ repoId: repo.id });
      if (existing) {
        await GitHubSync.findByIdAndUpdate(existing._id, syncData);
        results.updated++;
      } else {
        await GitHubSync.create(syncData);
        results.created++;
      }
    }

    // Match GitHub repos with existing projects and Vercel deployments
    const vercelProjects = await VercelSync.find({});

    for (const repo of repos) {
      if (repo.archived || repo.fork || repo.private) continue;

      const slug = repo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

      // Check if a project already exists for this repo
      let project = await Project.findOne({ slug });

      if (!project) {
        // Try matching by Vercel project
        const vercelMatch = vercelProjects.find((v) => v.name === repo.name || v.githubRepo === repo.full_name);

        project = await Project.create({
          title: repo.name,
          slug,
          description: repo.description || "No description provided.",
          category: "Full-Stack",
          technologies: repo.language ? [repo.language, ...repo.topics] : repo.topics,
          githubUrl: repo.html_url,
          liveUrl: vercelMatch?.productionUrl || vercelMatch?.deploymentUrl,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          lastUpdated: repo.updated_at ? new Date(repo.updated_at) : new Date(),
          language: repo.language || undefined,
          topics: repo.topics,
          defaultBranch: repo.default_branch,
          vercelProjectId: vercelMatch?.projectId,
          vercelDeploymentUrl: vercelMatch?.productionUrl,
          vercelDeploymentStatus: vercelMatch?.status,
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
