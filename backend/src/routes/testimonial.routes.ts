import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { testimonialService } from "../services/testimonial.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", asyncHandler(async (req, res) => {
  const { published, featured, limit, skip } = req.query;
  const result = await testimonialService.getAll({
    published: published !== undefined ? published === "true" : undefined,
    featured: featured !== undefined ? featured === "true" : undefined,
    limit: limit ? Number(limit) : 50,
    skip: skip ? Number(skip) : 0,
  });
  res.status(200).json({ success: true, data: result });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.getById(req.params.id as string);
  res.status(200).json({ success: true, data: testimonial });
}));

router.post("/", requireAdmin, asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.create(req.body);
  res.status(201).json({ success: true, data: testimonial });
}));

router.put("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.update(req.params.id as string, req.body);
  res.status(200).json({ success: true, data: testimonial });
}));

router.delete("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.delete(req.params.id as string);
  res.status(200).json({ success: true, data: testimonial });
}));

export default router;
