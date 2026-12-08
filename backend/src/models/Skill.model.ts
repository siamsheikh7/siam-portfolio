import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISkill extends Document {
  name: string;
  category:
    | "frontend"
    | "backend"
    | "language"
    | "database"
    | "cms"
    | "tool"
    | "design";
  level: number;
  icon?: string;
  published: boolean;
  order: number;
}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["frontend", "backend", "language", "database", "cms", "tool", "design"],
    },
    level: { type: Number, required: true, min: 0, max: 100, default: 50 },
    icon: { type: String },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, published: 1 });
skillSchema.index({ order: 1 });

export const Skill: Model<ISkill> =
  (mongoose.models.Skill as Model<ISkill>) || mongoose.model<ISkill>("Skill", skillSchema);
