import { User } from "../models/User.model.js";
import { signToken, verifyToken } from "../utils/jwt.js";
import { AppError } from "../utils/appError.js";
import { env } from "../config/env.js";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}

interface LoginInput {
  email: string;
  password: string;
}

export const authService = {
  async bootstrapAdmin() {
    if (!env.BOOTSTRAP_ADMIN_EMAIL || !env.BOOTSTRAP_ADMIN_PASSWORD) return null;

    const existing = await User.findOne({ email: env.BOOTSTRAP_ADMIN_EMAIL.toLowerCase() });
    if (existing) return existing.role === "admin" ? existing : null;

    return User.create({
      name: "Siam Sheikh",
      email: env.BOOTSTRAP_ADMIN_EMAIL.toLowerCase(),
      password: env.BOOTSTRAP_ADMIN_PASSWORD,
      role: "admin",
    });
  },
  async register(input: RegisterInput) {
    const existing = await User.findOne({ email: input.email.toLowerCase() });
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const user = await User.create({
      name: input.name,
      email: input.email.toLowerCase(),
      password: input.password,
      role: input.role || "user",
    });

    const token = signToken({ userId: user._id.toString(), email: user.email, role: user.role });

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  },

  async login(input: LoginInput) {
    const user = await User.findOne({ email: input.email.toLowerCase() });
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    if (!user.isActive) {
      throw new AppError("Account is deactivated", 403);
    }
    if (user.role !== "admin") {
      throw new AppError("Admin access required", 403);
    }

    const isMatch = await user.comparePassword(input.password);
    if (!isMatch) {
      throw new AppError("Invalid email or password", 401);
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = signToken({ userId: user._id.toString(), email: user.email, role: user.role });

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  },

  async verifyToken(token: string) {
    const payload = verifyToken(token);
    const user = await User.findById(payload.userId).select("-password");
    if (!user || !user.isActive) {
      throw new AppError("User not found or deactivated", 401);
    }
    return user;
  },
};
