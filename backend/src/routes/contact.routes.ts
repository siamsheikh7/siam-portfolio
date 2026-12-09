import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { contactService } from "../services/contact.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    throw new AppError("Name, email, and message are required", 400);
  }
  const contact = await contactService.create({
    name,
    email,
    subject: req.body.subject,
    message,
    ip: req.ip,
    userAgent: req.get("user-agent"),
  });
  res.status(201).json({ success: true, data: contact });
}));

router.get("/", requireAdmin, asyncHandler(async (req, res) => {
  const { status, limit, skip } = req.query;
  const result = await contactService.getAll({
    status: status as string,
    limit: limit ? Number(limit) : 50,
    skip: skip ? Number(skip) : 0,
  });
  res.status(200).json({ success: true, data: result });
}));

router.get("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const contact = await contactService.getById(req.params.id as string);
  res.status(200).json({ success: true, data: contact });
}));

router.patch("/:id/status", requireAdmin, asyncHandler(async (req, res) => {
  const contact = await contactService.updateStatus(req.params.id as string, req.body.status);
  res.status(200).json({ success: true, data: contact });
}));

router.delete("/:id", requireAdmin, asyncHandler(async (req, res) => {
  const contact = await contactService.delete(req.params.id as string);
  res.status(200).json({ success: true, data: contact });
}));

export default router;
