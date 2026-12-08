import { Experience } from "../models/Experience.model.js";
import { AppError } from "../utils/appError.js";

type ExperienceType = "employment" | "freelance" | "internship" | "project";

interface CreateExperienceInput {
  title: string;
  company: string;
  type?: ExperienceType;
  location?: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
  description: string;
  technologies?: string[];
  highlights?: string[];
  published?: boolean;
  order?: number;
}

export const experienceService = {
  async create(input: CreateExperienceInput) {
    const experience = await Experience.create({
      title: input.title,
      company: input.company,
      type: input.type ?? "employment",
      location: input.location,
      startDate: input.startDate,
      endDate: input.endDate,
      current: input.current ?? false,
      description: input.description,
      technologies: input.technologies ?? [],
      highlights: input.highlights ?? [],
      published: input.published ?? true,
      order: input.order ?? 0,
    });
    return experience;
  },

  async getAll({ published }: { published?: boolean }) {
    const filter: Record<string, unknown> = {};
    if (published !== undefined) filter.published = published;

    return Experience.find(filter).sort({ order: 1, startDate: -1 });
  },

  async getById(id: string) {
    const experience = await Experience.findById(id);
    if (!experience) {
      throw new AppError("Experience not found", 404);
    }
    return experience;
  },

  async update(id: string, input: Partial<CreateExperienceInput>) {
    const experience = await Experience.findByIdAndUpdate(id, input, { new: true, runValidators: true });
    if (!experience) {
      throw new AppError("Experience not found", 404);
    }
    return experience;
  },

  async delete(id: string) {
    const experience = await Experience.findByIdAndDelete(id);
    if (!experience) {
      throw new AppError("Experience not found", 404);
    }
    return experience;
  },
};
