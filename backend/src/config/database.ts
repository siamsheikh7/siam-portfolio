import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

export const connectDatabase = async (): Promise<void> => {
  if (isConnected) {
    console.log("MongoDB already connected.");
    return;
  }

  if (!env.MONGODB_URI) {
    console.warn("MongoDB URI is not configured. Running without database.");
    return;
  }

  try {
    // Trim the URI and extract database name
    const uri = env.MONGODB_URI.trim();
    const pathPart = uri.split("?")[0];
    const lastSegment = pathPart.split("/").pop() || "";
    const dbName = lastSegment && lastSegment !== "" ? lastSegment : "siam_port";

    await mongoose.connect(uri, {
      dbName: "siam_port",
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Use IPv4, skip trying IPv6
    });

    isConnected = true;
    console.log(`MongoDB connected successfully to database: ${dbName || "siam_port"}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
    console.log("MongoDB disconnected.");
  }
};

export const getConnectionStatus = (): boolean => isConnected;