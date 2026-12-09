import type { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { AppError } from "../utils/appError.js";

export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  const authorization = req.get("authorization");
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : undefined;

  if (!token) {
    next(new AppError("Authentication required", 401));
    return;
  }

  try {
    await authService.verifyToken(token);
    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
      return;
    }
    next(new AppError("Invalid or expired authentication token", 401));
  }
};

export const requireAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  await requireAuth(req, res, async (authError?: unknown) => {
    if (authError) {
      next(authError as Error);
      return;
    }

    try {
      const authorization = req.get("authorization");
      const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";
      const user = await authService.verifyToken(token);
      if (user.role !== "admin") {
        next(new AppError("Admin access required", 403));
        return;
      }
      next();
    } catch (error) {
      if (error instanceof AppError) {
        next(error);
        return;
      }
      next(new AppError("Invalid or expired authentication token", 401));
    }
  });
};
