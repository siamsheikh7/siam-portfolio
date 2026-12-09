import { Router } from "express";
import { getConnectionStatus } from "../config/database.js";

const router = Router();

router.get("/", (_req, res) => {
  const dbStatus = getConnectionStatus();
  res.status(dbStatus ? 200 : 503).json({
    success: true,
    message: "Siam Port API is running",
    service: "siam-port-backend",
    timestamp: new Date().toISOString(),
    database: {
      connected: dbStatus,
      status: dbStatus ? "connected" : "disconnected",
    },
  });
});

export default router;
