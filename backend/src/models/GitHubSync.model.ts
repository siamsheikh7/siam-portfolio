import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGitHubSync extends Document {
  repoId: number;
  name: string;
  fullName: string;
  description?: string;
  htmlUrl: string;
  cloneUrl?: string;
  defaultBranch: string;
  language?: string;
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  size: number;
  topics: string[];
  pushedAt?: Date;
  updatedAt?: Date;
  createdAtGitHub?: Date;
  archived: boolean;
  fork: boolean;
  private: boolean;
  readme?: string;
  syncedAt: Date;
}

const githubSyncSchema = new Schema<IGitHubSync>(
  {
    repoId: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true },
    fullName: { type: String, required: true },
    description: { type: String },
    htmlUrl: { type: String, required: true },
    cloneUrl: { type: String },
    defaultBranch: { type: String, required: true },
    language: { type: String },
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    watchers: { type: Number, default: 0 },
    openIssues: { type: Number, default: 0 },
    size: { type: Number, default: 0 },
    topics: [{ type: String, trim: true }],
    pushedAt: { type: Date },
    updatedAt: { type: Date },
    createdAtGitHub: { type: Date },
    archived: { type: Boolean, default: false },
    fork: { type: Boolean, default: false },
    private: { type: Boolean, default: false },
    readme: { type: String },
    syncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

githubSyncSchema.index({ language: 1 });
githubSyncSchema.index({ topics: 1 });
githubSyncSchema.index({ syncedAt: -1 });

export const GitHubSync: Model<IGitHubSync> =
  (mongoose.models.GitHubSync as Model<IGitHubSync>) ||
  mongoose.model<IGitHubSync>("GitHubSync", githubSyncSchema);
