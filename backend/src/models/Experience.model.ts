import mongoose, { Schema, Document, Model } from "mongoose";

export interface IExperience extends Document {
  title: string;
  company: string;
  type: "employment" | "freelance" | "internship" | "project";
  location?: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  description: string;
  technologies: string[];
  highlights: string[];
  published: boolean;
  order: number;
}

const experienceSchema = new Schema<IExperience>(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["employment", "freelance", "internship", "project"],
      default: "employment",
    },
    location: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    current: { type: Boolean, default: false },
    description: { type: String, required: true },
    technologies: [{ type: String, trim: true }],
    highlights: [{ type: String, trim: true }],
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

experienceSchema.index({ published: 1, order: 1 });
experienceSchema.index({ current: 1 });

export const Experience: Model<IExperience> =
  (mongoose.models.Experience as Model<IExperience>) ||
  mongoose.model<IExperience>("Experience", experienceSchema);
