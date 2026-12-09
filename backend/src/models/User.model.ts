import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";
import { createHash, timingSafeEqual } from "crypto";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
  isActive: boolean;
  lastLoginAt?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8 },
    role: { type: String, enum: ["admin", "user"], default: "user" },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

const hashPassword = (password: string): string => {
  return bcrypt.hashSync(password, 12);
};

userSchema.pre("save", async function () {
  const doc = this as unknown as { isModified: (path: string) => boolean; password: string };
  if (!doc.isModified("password")) return;
  doc.password = hashPassword(doc.password);
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  if (this.password.startsWith("$2")) {
    return bcrypt.compare(candidatePassword, this.password);
  }

  if (/^[a-f0-9]{64}$/i.test(this.password)) {
    const legacyHash = createHash("sha256").update(candidatePassword).digest("hex");
    const stored = Buffer.from(this.password, "hex");
    const candidate = Buffer.from(legacyHash, "hex");
    if (stored.length !== candidate.length) return false;
    const matches = timingSafeEqual(stored, candidate);
    if (matches) this.password = await hashPassword(candidatePassword);
    return matches;
  }

  return false;
};

userSchema.index({ email: 1 });
userSchema.index({ role: 1 });

export const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>("User", userSchema);
