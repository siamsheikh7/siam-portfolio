import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import projectRoutes from "./project.routes.js";
import chatRoutes from "./chat.routes.js";
import contactRoutes from "./contact.routes.js";
import testimonialRoutes from "./testimonial.routes.js";
import skillRoutes from "./skill.routes.js";
import experienceRoutes from "./experience.routes.js";
import githubRoutes from "./github.routes.js";
import vercelRoutes from "./vercel.routes.js";
import newsletterRoutes from "./newsletter.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/chat", chatRoutes);
router.use("/contact", contactRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/skills", skillRoutes);
router.use("/experience", experienceRoutes);
router.use("/github", githubRoutes);
router.use("/vercel", vercelRoutes);
router.use("/newsletter", newsletterRoutes);

export default router;
