import { env } from "../config/env.js";

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const level = () => {
  const envValue = env.NODE_ENV === "development" ? "debug" : "warn";
  return envValue;
};

const colors = {
  error: "red",
  warn: "yellow",
  info: "green",
  http: "magenta",
  debug: "blue",
};

export const logger = {
  error: (message: string, meta?: unknown) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, meta || "");
  },
  warn: (message: string, meta?: unknown) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, meta || "");
  },
  info: (message: string, meta?: unknown) => {
    console.info(`[INFO] ${new Date().toISOString()} - ${message}`, meta || "");
  },
  http: (message: string, meta?: unknown) => {
    console.info(`[HTTP] ${new Date().toISOString()} - ${message}`, meta || "");
  },
  debug: (message: string, meta?: unknown) => {
    if (env.NODE_ENV === "development") {
      console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`, meta || "");
    }
  },
};
