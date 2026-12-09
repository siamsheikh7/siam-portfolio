import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(5000),
  CLIENT_URL: z.string().default("http://localhost:3000"),
  MONGODB_URI: z.string().trim().default(""),
  MONGODB_DATABASE: z.string().trim().default("siam_port"),
  JWT_SECRET: z.string().trim().default("dev-secret-change-in-production"),
  GITHUB_TOKEN: z.string().default(""),
  GITHUB_USERNAME: z.string().default("siamsheikh7"),
  VERCEL_TOKEN: z.string().default(""),
  VERCEL_TEAM_ID: z.string().default(""),
  BOOTSTRAP_ADMIN_EMAIL: z.string().email().optional().or(z.literal("")).default(""),
  BOOTSTRAP_ADMIN_PASSWORD: z.string().min(8).optional().or(z.literal("")).default(""),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(15 * 60 * 1000),
  RATE_LIMIT_MAX: z.coerce.number().default(100),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:", result.error.flatten());
  process.exit(1);
}

if (result.data.NODE_ENV === "production") {
  if (!result.data.MONGODB_URI) {
    console.error("Invalid environment configuration: MONGODB_URI is required in production.");
    process.exit(1);
  }
  if (result.data.JWT_SECRET === "dev-secret-change-in-production") {
    console.error("Invalid environment configuration: JWT_SECRET must be configured in production.");
    process.exit(1);
  }
}

export const env = result.data;
