import mongoose, { Schema, Document, Model } from "mongoose";

export interface INewsletter extends Document {
  email: string;
  subscribed: boolean;
}

const newsletterSchema = new Schema<INewsletter>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subscribed: { type: Boolean, default: true },
  },
  { timestamps: true }
);

newsletterSchema.index({ email: 1 }, { unique: true });

export const Newsletter: Model<INewsletter> =
  (mongoose.models.Newsletter as Model<INewsletter>) ||
  mongoose.model<INewsletter>("Newsletter", newsletterSchema);
