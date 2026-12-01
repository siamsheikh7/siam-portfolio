import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Siam Port API is running",
    service: "siam-port-backend",
    timestamp: new Date().toISOString()
  });
});

export default router;
