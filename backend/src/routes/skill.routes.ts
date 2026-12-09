import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { skillService } from "../services/skill.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", asyncHandler(async (req, res) => {
  const { category, published } = req.query;
  const skills = await skillService.getAll({
    category: category as any,
    published: published !== undefined ? published === "true" : undefined,
  });
  res.status(200).json({ success: true, data: skills });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const skill = await skillService.getById(req.params.id as string);
  res.status(200).json({ success: true, data: skill });
}));

router.post("/", requireAdmin, asyncHandler(async (req, res) => {
  const skill = await skillService.create(req.body);
  res.status(201).json({ success: true, data: skill });
}));

router.put("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const skill = await skillService.update(req.params.id as string, req.body);
  res.status(200).json({ success: true, data: skill });
}));

router.delete("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const skill = await skillService.delete(req.params.id as string);
  res.status(200).json({ success: true, data: skill });
}));

export default router;
