import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { vercelService } from "../services/vercel.service.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/sync", requireAdmin, asyncHandler(async (_req, res) => {
  const result = await vercelService.sync();
  res.status(200).json({ success: true, data: result });
}));

router.get("/projects", requireAdmin, asyncHandler(async (_req, res) => {
  const projects = await vercelService.fetchProjects();
  res.status(200).json({ success: true, data: projects });
}));

export default router;
