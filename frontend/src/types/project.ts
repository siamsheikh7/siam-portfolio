export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  images: string[];
  featured: boolean;
  published: boolean;
  homepage: boolean;
  stars: number;
  forks: number;
  lastUpdated?: string;
  defaultBranch?: string;
  language?: string;
  topics: string[];
  vercelProjectId?: string;
  vercelDeploymentUrl?: string;
  vercelDeploymentStatus?: "ready" | "building" | "error";
  customTitle?: string;
  customDescription?: string;
  customThumbnail?: string;
  customTechnologies?: string[];
  customCategory?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFilters {
  published?: boolean;
  featured?: boolean;
  homepage?: boolean;
  category?: string;
  limit?: number;
  skip?: number;
}

export interface RelatedProject {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  thumbnail?: string;
  stars: number;
  forks: number;
}
