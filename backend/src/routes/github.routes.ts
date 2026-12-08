import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { githubService } from "../services/github.service.js";
import { AppError } from "../utils/appError.js";

const router = Router();

router.post("/sync", asyncHandler(async (_req, res) => {
  const result = await githubService.sync();
  res.status(200).json({ success: true, data: result });
}));

router.get("/repos", asyncHandler(async (_req, res) => {
  const repos = await githubService.fetchRepos();
  res.status(200).json({ success: true, data: repos });
}));

export default router;
