import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMessage extends Document {
  conversationId: string;
  senderId: string;
  senderType: "visitor" | "admin";
  senderName?: string;
  content: string;
  messageType: "text" | "system";
  read: boolean;
  readAt?: Date;
  createdAt: Date;
}

export interface IChat extends Document {
  conversationId: string;
  visitorName?: string;
  visitorEmail?: string;
  visitorId?: string;
  status: "open" | "closed" | "archived";
  unreadCount: number;
  lastMessageAt: Date;
  adminId?: mongoose.Types.ObjectId;
  messages: IMessage[];
}

const messageSchema = new Schema<IMessage>(
  {
    conversationId: { type: String, required: true, index: true },
    senderId: { type: String, required: true },
    senderType: { type: String, enum: ["visitor", "admin"], required: true },
    senderName: { type: String },
    content: { type: String, required: true },
    messageType: { type: String, enum: ["text", "system"], default: "text" },
    read: { type: Boolean, default: false },
    readAt: { type: Date },
  },
  { timestamps: true }
);

const chatSchema = new Schema<IChat>(
  {
    conversationId: { type: String, required: true, unique: true, index: true },
    visitorName: { type: String },
    visitorEmail: { type: String },
    visitorId: { type: String },
    status: {
      type: String,
      enum: ["open", "closed", "archived"],
      default: "open",
    },
    unreadCount: { type: Number, default: 0 },
    lastMessageAt: { type: Date, default: Date.now },
    adminId: { type: Schema.Types.ObjectId, ref: "User" },
    messages: [messageSchema],
  },
  { timestamps: true }
);

chatSchema.index({ status: 1 });
chatSchema.index({ lastMessageAt: -1 });
chatSchema.index({ "messages.createdAt": -1 });

export const Chat: Model<IChat> =
  (mongoose.models.Chat as Model<IChat>) || mongoose.model<IChat>("Chat", chatSchema);
