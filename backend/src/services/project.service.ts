import { Project } from "../models/Project.model.js";
import { AppError } from "../utils/appError.js";

type ProjectStatus = "ready" | "building" | "error";

interface CreateProjectInput {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  images?: string[];
  featured?: boolean;
  published?: boolean;
  homepage?: boolean;
  customTitle?: string;
  customDescription?: string;
  customCategory?: string;
  customTechnologies?: string[];
}

interface UpdateProjectInput extends Partial<CreateProjectInput> {
  slug?: string;
}

interface SyncProjectInput {
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  stars: number;
  forks: number;
  lastUpdated?: Date;
  language?: string;
  topics: string[];
  defaultBranch?: string;
  vercelProjectId?: string;
  vercelDeploymentUrl?: string;
  vercelDeploymentStatus?: ProjectStatus;
}

export const projectService = {
  async create(input: CreateProjectInput, createdBy?: string) {
    const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const existing = await Project.findOne({ slug });
    if (existing) {
      throw new AppError("A project with this title already exists", 409);
    }

    const project = await Project.create({
      ...input,
      slug,
      featured: input.featured ?? false,
      published: input.published ?? false,
      homepage: input.homepage ?? false,
      technologies: input.technologies || [],
      images: input.images || [],
      createdBy: createdBy ? createdBy : undefined,
    });

    return project;
  },

  async getAll({ published, featured, homepage, category, limit = 50, skip = 0 }: { published?: boolean; featured?: boolean; homepage?: boolean; category?: string; limit?: number; skip?: number }) {
    const filter: Record<string, unknown> = {};
    if (published !== undefined) filter.published = published;
    if (featured !== undefined) filter.featured = featured;
    if (homepage !== undefined) filter.homepage = homepage;
    if (category) filter.category = category;

    const [projects, total] = await Promise.all([
      Project.find(filter).sort({ order: -1, createdAt: -1 }).limit(limit).skip(skip),
      Project.countDocuments(filter),
    ]);

    return { projects, total };
  },

  async getBySlug(slug: string) {
    const project = await Project.findOne({ slug });
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async getById(id: string) {
    const project = await Project.findById(id);
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async update(id: string, input: UpdateProjectInput, userId?: string) {
    const project = await Project.findById(id);
    if (!project) {
      throw new AppError("Project not found", 404);
    }

    const updateData: Record<string, unknown> = { ...input };

    // Protect synced fields from being overwritten unless custom equivalents exist
    if (input.customTitle) {
      updateData.customTitle = input.customTitle;
    }
    if (input.customDescription) {
      updateData.customDescription = input.customDescription;
    }
    if (input.customCategory) {
      updateData.customCategory = input.customCategory;
    }
    if (input.customTechnologies) {
      updateData.customTechnologies = input.customTechnologies;
    }

    if (userId) {
      updateData.createdBy = userId;
    }

    const updated = await Project.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    return updated;
  },

  async delete(id: string) {
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async syncProjects(projects: SyncProjectInput[]) {
    const results = { created: 0, updated: 0, skipped: 0 };

    for (const input of projects) {
      const existing = await Project.findOne({ slug: input.slug });

      if (existing) {
        // Only update synced fields; preserve custom fields
        const updateData: Record<string, unknown> = {
          title: input.title,
          description: input.description,
          category: input.category,
          technologies: input.technologies,
          githubUrl: input.githubUrl,
          liveUrl: input.liveUrl,
          thumbnail: input.thumbnail,
          stars: input.stars,
          forks: input.forks,
          lastUpdated: input.lastUpdated,
          language: input.language,
          topics: input.topics,
          defaultBranch: input.defaultBranch,
          vercelProjectId: input.vercelProjectId,
          vercelDeploymentUrl: input.vercelDeploymentUrl,
          vercelDeploymentStatus: input.vercelDeploymentStatus,
        };

        // Preserve custom overrides
        if (existing.customTitle) updateData.title = existing.customTitle;
        if (existing.customDescription) updateData.description = existing.customDescription;
        if (existing.customCategory) updateData.category = existing.customCategory;
        if (existing.customTechnologies?.length) updateData.technologies = existing.customTechnologies;

        await Project.findByIdAndUpdate(existing._id, updateData);
        results.updated++;
      } else {
        await Project.create({
          ...input,
          published: false,
          featured: false,
          homepage: false,
        });
        results.created++;
      }
    }

    return results;
  },

  async setPublishStatus(id: string, published: boolean) {
    const project = await Project.findByIdAndUpdate(id, { published }, { new: true });
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async setFeatured(id: string, featured: boolean) {
    const project = await Project.findByIdAndUpdate(id, { featured }, { new: true });
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async setHomepage(id: string, homepage: boolean) {
    const project = await Project.findByIdAndUpdate(id, { homepage }, { new: true });
    if (!project) {
      throw new AppError("Project not found", 404);
    }
    return project;
  },

  async getRelated(slug: string, limit = 4) {
    const current = await Project.findOne({ slug });
    if (!current) return [];

    const related = await Project.find({
      slug: { $ne: slug },
      published: true,
      $or: [
        { category: current.category },
        { technologies: { $in: current.technologies } },
        { topics: { $in: current.topics } },
      ],
    })
      .sort({ updatedAt: -1 })
      .limit(limit);

    return related;
  },
};
