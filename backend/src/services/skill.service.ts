import { Skill } from "../models/Skill.model.js";
import { AppError } from "../utils/appError.js";

type SkillCategory = "frontend" | "backend" | "language" | "database" | "cms" | "tool" | "design";

interface CreateSkillInput {
  name: string;
  category: SkillCategory;
  level?: number;
  icon?: string;
  published?: boolean;
  order?: number;
}

export const skillService = {
  async create(input: CreateSkillInput) {
    const skill = await Skill.create({
      name: input.name,
      category: input.category,
      level: input.level ?? 50,
      icon: input.icon,
      published: input.published ?? true,
      order: input.order ?? 0,
    });
    return skill;
  },

  async getAll({ category, published }: { category?: SkillCategory; published?: boolean }) {
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    if (published !== undefined) filter.published = published;

    return Skill.find(filter).sort({ order: 1, name: 1 });
  },

  async getById(id: string) {
    const skill = await Skill.findById(id);
    if (!skill) {
      throw new AppError("Skill not found", 404);
    }
    return skill;
  },

  async update(id: string, input: Partial<CreateSkillInput>) {
    const skill = await Skill.findByIdAndUpdate(id, input, { new: true, runValidators: true });
    if (!skill) {
      throw new AppError("Skill not found", 404);
    }
    return skill;
  },

  async delete(id: string) {
    const skill = await Skill.findByIdAndDelete(id);
    if (!skill) {
      throw new AppError("Skill not found", 404);
    }
    return skill;
  },
};
