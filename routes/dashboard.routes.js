import { Router } from "express";
import { getStats, getRecentLeads, getRecentInvoices } from "../controllers/dashboard.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(protect);
router.get("/stats", getStats);
router.get("/recent-leads", getRecentLeads);
router.get("/recent-invoices", getRecentInvoices);
export default router;
