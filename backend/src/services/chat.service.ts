import { Chat } from "../models/Chat.model.js";
import { AppError } from "../utils/appError.js";

interface CreateMessageInput {
  conversationId: string;
  senderId: string;
  senderType: "visitor" | "admin";
  senderName?: string;
  content: string;
}

interface CreateConversationInput {
  visitorName?: string;
  visitorEmail?: string;
  visitorId?: string;
}

export const chatService = {
  async getOrCreateConversation(input: CreateConversationInput) {
    const visitorId = input.visitorId || `visitor_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    let chat = await Chat.findOne({ visitorId, status: "open" }).sort({ lastMessageAt: -1 });

    if (!chat) {
      chat = await Chat.create({
        conversationId: `conv_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        visitorName: input.visitorName,
        visitorEmail: input.visitorEmail,
        visitorId,
        status: "open",
        unreadCount: 0,
        messages: [],
      });
    }

    return chat;
  },

  async getConversationById(conversationId: string) {
    const chat = await Chat.findOne({ conversationId });
    if (!chat) {
      throw new AppError("Conversation not found", 404);
    }
    return chat;
  },

  async addMessage(input: CreateMessageInput) {
    const chat = await Chat.findOne({ conversationId: input.conversationId });
    if (!chat) {
      throw new AppError("Conversation not found", 404);
    }

    chat.messages.push({
      conversationId: input.conversationId,
      senderId: input.senderId,
      senderType: input.senderType,
      senderName: input.senderName,
      content: input.content,
      messageType: "text",
      read: input.senderType === "admin",
      readAt: input.senderType === "admin" ? new Date() : undefined,
    } as any);

    chat.lastMessageAt = new Date();

    if (input.senderType === "visitor") {
      chat.unreadCount += 1;
    } else {
      chat.unreadCount = 0;
    }

    await chat.save();
    return chat;
  },

  async getAllConversations({ status, limit = 50, skip = 0 }: { status?: string; limit?: number; skip?: number }) {
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const [chats, total] = await Promise.all([
      Chat.find(filter)
        .sort({ lastMessageAt: -1 })
        .limit(limit)
        .skip(skip)
        .select("-messages"),
      Chat.countDocuments(filter),
    ]);

    return { chats, total };
  },

  async getUnreadCount() {
    const result = await Chat.aggregate([
      { $group: { _id: null, total: { $sum: "$unreadCount" } } },
    ]);
    return result[0]?.total || 0;
  },

  async markAsRead(conversationId: string) {
    const chat = await Chat.findOne({ conversationId });
    if (!chat) {
      throw new AppError("Conversation not found", 404);
    }

    chat.messages.forEach((msg) => {
      if (!msg.read) {
        msg.read = true;
        msg.readAt = new Date();
      }
    });
    chat.unreadCount = 0;
    await chat.save();

    return chat;
  },

  async updateStatus(conversationId: string, status: "open" | "closed" | "archived") {
    const chat = await Chat.findOneAndUpdate(
      { conversationId },
      { status },
      { new: true }
    );
    if (!chat) {
      throw new AppError("Conversation not found", 404);
    }
    return chat;
  },
};
