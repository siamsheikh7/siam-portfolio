import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { chatService } from "../services/chat.service.js";
import { AppError } from "../utils/appError.js";
import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/conversations", asyncHandler(async (req, res) => {
  const { visitorName, visitorEmail, visitorId } = req.body;
  const chat = await chatService.getOrCreateConversation({ visitorName, visitorEmail, visitorId });
  res.status(201).json({ success: true, data: chat });
}));

router.get("/conversations/:conversationId", asyncHandler(async (req, res) => {
  const chat = await chatService.getConversationById(req.params.conversationId as string);
  res.status(200).json({ success: true, data: chat });
}));

router.post("/conversations/:conversationId/messages", asyncHandler(async (req, res) => {
  const { content, senderId, senderType, senderName } = req.body;
  if (!content || !senderId || !senderType) {
    throw new AppError("Content, senderId, and senderType are required", 400);
  }
  const chat = await chatService.addMessage({
    conversationId: req.params.conversationId as string,
    content,
    senderId,
    senderType,
    senderName,
  });
  res.status(201).json({ success: true, data: chat });
}));

router.get("/conversations", requireAdmin, asyncHandler(async (req, res) => {
  const { status, limit, skip } = req.query;
  const result = await chatService.getAllConversations({
    status: status as string,
    limit: limit ? Number(limit) : 50,
    skip: skip ? Number(skip) : 0,
  });
  res.status(200).json({ success: true, data: result });
}));

router.patch("/conversations/:conversationId/read", requireAdmin, asyncHandler(async (req, res) => {
  const chat = await chatService.markAsRead(req.params.conversationId as string);
  res.status(200).json({ success: true, data: chat });
}));

router.patch("/conversations/:conversationId/status", requireAdmin, asyncHandler(async (req, res) => {
  const chat = await chatService.updateStatus(req.params.conversationId as string, req.body.status);
  res.status(200).json({ success: true, data: chat });
}));

router.get("/unread-count", requireAdmin, asyncHandler(async (_req, res) => {
  const count = await chatService.getUnreadCount();
  res.status(200).json({ success: true, data: { count } });
}));

export default router;
