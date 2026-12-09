import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { projectService } from "../services/project.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Public routes
router.get("/", asyncHandler(async (req, res) => {
  const { published, featured, homepage, category, limit, skip } = req.query;
  const result = await projectService.getAll({
    published: published !== undefined ? published === "true" : undefined,
    featured: featured !== undefined ? featured === "true" : undefined,
    homepage: homepage !== undefined ? homepage === "true" : undefined,
    category: category as string,
    limit: limit ? Number(limit) : 50,
    skip: skip ? Number(skip) : 0,
  });
  res.status(200).json({ success: true, data: result });
}));

router.get("/slug/:slug", asyncHandler(async (req, res) => {
  const project = await projectService.getBySlug(req.params.slug as string);
  res.status(200).json({ success: true, data: project });
}));

router.get("/related/:slug", asyncHandler(async (req, res) => {
  const related = await projectService.getRelated(req.params.slug as string, Number(req.query.limit) || 4);
  res.status(200).json({ success: true, data: related });
}));

// Admin routes (placeholder - add auth middleware later)
router.post("/", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.create(req.body);
  res.status(201).json({ success: true, data: project });
}));

router.get("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.getById(req.params.id as string);
  res.status(200).json({ success: true, data: project });
}));

router.put("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.update(req.params.id as string, req.body);
  res.status(200).json({ success: true, data: project });
}));

router.delete("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.delete(req.params.id as string);
  res.status(200).json({ success: true, data: project });
}));

router.patch("/:id/publish", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.setPublishStatus(req.params.id as string, req.body.published);
  res.status(200).json({ success: true, data: project });
}));

router.patch("/:id/featured", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.setFeatured(req.params.id as string, req.body.featured);
  res.status(200).json({ success: true, data: project });
}));

router.patch("/:id/homepage", requireAdmin, asyncHandler(async (req, res) => {
  const project = await projectService.setHomepage(req.params.id as string, req.body.homepage);
  res.status(200).json({ success: true, data: project });
}));

export default router;
