import { Testimonial } from "../models/Testimonial.model.js";
import { AppError } from "../utils/appError.js";

interface CreateTestimonialInput {
  name: string;
  role: string;
  company: string;
  review: string;
  rating?: number;
  featured?: boolean;
  published?: boolean;
  image?: string;
  order?: number;
}

export const testimonialService = {
  async create(input: CreateTestimonialInput) {
    const testimonial = await Testimonial.create({
      name: input.name,
      role: input.role,
      company: input.company,
      review: input.review,
      rating: input.rating ?? 5,
      featured: input.featured ?? false,
      published: input.published ?? true,
      image: input.image,
      order: input.order ?? 0,
    });
    return testimonial;
  },

  async getAll({ published, featured, limit = 50, skip = 0 }: { published?: boolean; featured?: boolean; limit?: number; skip?: number }) {
    const filter: Record<string, unknown> = {};
    if (published !== undefined) filter.published = published;
    if (featured !== undefined) filter.featured = featured;

    const [testimonials, total] = await Promise.all([
      Testimonial.find(filter).sort({ order: 1, createdAt: -1 }).limit(limit).skip(skip),
      Testimonial.countDocuments(filter),
    ]);

    return { testimonials, total };
  },

  async getById(id: string) {
    const testimonial = await Testimonial.findById(id);
    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }
    return testimonial;
  },

  async update(id: string, input: Partial<CreateTestimonialInput>) {
    const testimonial = await Testimonial.findByIdAndUpdate(id, input, { new: true, runValidators: true });
    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }
    return testimonial;
  },

  async delete(id: string) {
    const testimonial = await Testimonial.findByIdAndDelete(id);
    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }
    return testimonial;
  },
};
