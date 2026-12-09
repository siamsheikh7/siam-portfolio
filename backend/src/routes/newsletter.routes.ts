import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Newsletter } from "../models/Newsletter.model.js";

const router = Router();

router.post("/subscribe", asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  const existing = await Newsletter.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(200).json({ success: true, message: "Already subscribed" });
  }

  const newsletter = await Newsletter.create({ email: email.toLowerCase() });
  res.status(201).json({ success: true, data: newsletter });
}));

export default router;
