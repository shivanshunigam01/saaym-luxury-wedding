import { Router } from "express";
import authRoutes from "./auth.routes.js";
import leadRoutes from "./lead.routes.js";
import invoiceRoutes from "./invoice.routes.js";
import dashboardRoutes from "./dashboard.routes.js";
import settingsRoutes from "./settings.routes.js";
import { galleryRouter, contentRouter } from "./content.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/leads", leadRoutes);
router.use("/invoices", invoiceRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/settings", settingsRoutes);
router.use("/gallery", galleryRouter);
router.use("/content", contentRouter);

export default router;
