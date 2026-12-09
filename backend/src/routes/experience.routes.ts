import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { experienceService } from "../services/experience.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", asyncHandler(async (req, res) => {
  const { published } = req.query;
  const experiences = await experienceService.getAll({
    published: published !== undefined ? published === "true" : undefined,
  });
  res.status(200).json({ success: true, data: experiences });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const experience = await experienceService.getById(req.params.id as string);
  res.status(200).json({ success: true, data: experience });
}));

router.post("/", requireAdmin, asyncHandler(async (req, res) => {
  const experience = await experienceService.create(req.body);
  res.status(201).json({ success: true, data: experience });
}));

router.put("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const experience = await experienceService.update(req.params.id as string, req.body);
  res.status(200).json({ success: true, data: experience });
}));

router.delete("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const experience = await experienceService.delete(req.params.id as string);
  res.status(200).json({ success: true, data: experience });
}));

export default router;
