import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { authService } from "./services/auth.service.js";

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    await authService.bootstrapAdmin();

    const server = app.listen(env.PORT, () => {
      console.log(`Siam Port API running at http://localhost:${env.PORT}`);
      console.log(`Health check: http://localhost:${env.PORT}/api/v1/health`);
    });

    let shuttingDown = false;
    const shutdown = (signal: string): void => {
      if (shuttingDown) return;
      shuttingDown = true;
      console.log(`${signal} received. Closing server...`);

      server.close(async () => {
        await disconnectDatabase();
        console.log("Server closed.");
        process.exit(0);
      });

      setTimeout(() => {
        console.error("Forced shutdown after timeout.");
        process.exit(1);
      }, 10_000).unref();
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

void startServer();
