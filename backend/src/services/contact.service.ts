import { Contact } from "../models/Contact.model.js";
import { AppError } from "../utils/appError.js";

interface CreateContactInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
  ip?: string;
  userAgent?: string;
}

export const contactService = {
  async create(input: CreateContactInput) {
    const contact = await Contact.create({
      name: input.name,
      email: input.email.toLowerCase(),
      subject: input.subject,
      message: input.message,
      ip: input.ip,
      userAgent: input.userAgent,
    });
    return contact;
  },

  async getAll({ status, limit = 50, skip = 0 }: { status?: string; limit?: number; skip?: number }) {
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const [contacts, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).limit(limit).skip(skip),
      Contact.countDocuments(filter),
    ]);

    return { contacts, total };
  },

  async getById(id: string) {
    const contact = await Contact.findById(id);
    if (!contact) {
      throw new AppError("Contact message not found", 404);
    }
    return contact;
  },

  async updateStatus(id: string, status: "new" | "read" | "replied" | "archived") {
    const contact = await Contact.findByIdAndUpdate(id, { status }, { new: true });
    if (!contact) {
      throw new AppError("Contact message not found", 404);
    }
    return contact;
  },

  async delete(id: string) {
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      throw new AppError("Contact message not found", 404);
    }
    return contact;
  },
};
