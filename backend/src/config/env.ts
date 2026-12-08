import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(5000),
  CLIENT_URL: z.string().default("http://localhost:3000"),
  MONGODB_URI: z.string().default(""),
  JWT_SECRET: z.string().min(1).default("dev-secret-change-in-production"),
  GITHUB_TOKEN: z.string().default(""),
  GITHUB_USERNAME: z.string().default("siamsheikh7"),
  VERCEL_TOKEN: z.string().default(""),
  VERCEL_TEAM_ID: z.string().default(""),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(15 * 60 * 1000),
  RATE_LIMIT_MAX: z.coerce.number().default(100),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:", result.error.flatten());
  process.exit(1);
}

export const env = result.data;
