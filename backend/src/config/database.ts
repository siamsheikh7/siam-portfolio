import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

const getDatabaseName = (uri: string): string => {
  try {
    const parsed = new URL(uri);
    const uriDatabase = decodeURIComponent(parsed.pathname.replace(/^\/+/, ""));
    return uriDatabase || env.MONGODB_DATABASE || "siam_port";
  } catch {
    return env.MONGODB_DATABASE || "siam_port";
  }
};

export const connectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }

  if (!env.MONGODB_URI) throw new Error("MONGODB_URI is not configured.");

  const uri = env.MONGODB_URI;
  const dbName = getDatabaseName(uri);
  try {
    await mongoose.connect(uri, {
      dbName,
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      family: 4,
    });

    await mongoose.connection.db?.admin().ping();
    isConnected = true;
    console.log(`MongoDB connected successfully to database: ${dbName}`);
  } catch (error) {
    isConnected = false;
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  isConnected = false;
};

export const getConnectionStatus = (): boolean => isConnected;