import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVercelSync extends Document {
  projectId: string;
  name: string;
  productionUrl?: string;
  deploymentUrl?: string;
  githubRepo?: string;
  framework?: string;
  status: "ready" | "building" | "error";
  createdAt: Date;
  updatedAt: Date;
  syncedAt: Date;
}

const vercelSyncSchema = new Schema<IVercelSync>(
  {
    projectId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    productionUrl: { type: String },
    deploymentUrl: { type: String },
    githubRepo: { type: String },
    framework: { type: String },
    status: {
      type: String,
      enum: ["ready", "building", "error"],
      default: "error",
    },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    syncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

vercelSyncSchema.index({ status: 1 });
vercelSyncSchema.index({ syncedAt: -1 });

export const VercelSync: Model<IVercelSync> =
  (mongoose.models.VercelSync as Model<IVercelSync>) ||
  mongoose.model<IVercelSync>("VercelSync", vercelSyncSchema);
