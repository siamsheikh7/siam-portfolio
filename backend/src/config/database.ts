import mongoose from "mongoose";
import { env } from "./env.js";

export const connectDatabase = async (): Promise<void> => {
  if (!env.MONGODB_URI) {
    console.warn("MongoDB URI is not configured. Running without database.");
    return;
  }

  await mongoose.connect(env.MONGODB_URI);
  console.log("MongoDB connected successfully.");
};
