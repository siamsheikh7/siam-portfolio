import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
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
  lastUpdated?: Date;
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
  createdBy?: mongoose.Types.ObjectId;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    shortDescription: { type: String },
    category: { type: String, required: true, trim: true },
    technologies: [{ type: String, trim: true }],
    githubUrl: { type: String },
    liveUrl: { type: String },
    thumbnail: { type: String },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    homepage: { type: Boolean, default: false },
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    lastUpdated: { type: Date },
    defaultBranch: { type: String },
    language: { type: String },
    topics: [{ type: String, trim: true }],
    vercelProjectId: { type: String },
    vercelDeploymentUrl: { type: String },
    vercelDeploymentStatus: {
      type: String,
      enum: ["ready", "building", "error"],
      default: "error",
    },
    customTitle: { type: String },
    customDescription: { type: String },
    customThumbnail: { type: String },
    customTechnologies: [{ type: String }],
    customCategory: { type: String },
    order: { type: Number, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

projectSchema.index({ slug: 1 }, { unique: true });
projectSchema.index({ published: 1, featured: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ technologies: 1 });
projectSchema.index({ homepage: 1 });

export const Project: Model<IProject> =
  (mongoose.models.Project as Model<IProject>) ||
  mongoose.model<IProject>("Project", projectSchema);
