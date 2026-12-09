import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { vercelService } from "../services/vercel.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/sync", requireAuth, asyncHandler(async (_req, res) => {
  const result = await vercelService.sync();
  res.status(200).json({ success: true, data: result });
}));

router.get("/projects", requireAuth, asyncHandler(async (_req, res) => {
  const projects = await vercelService.fetchProjects();
  res.status(200).json({ success: true, data: projects });
}));

export default router;
