import { Router } from "express";
import {
  createLead,
  getLeads,
  getLead,
  updateLead,
  deleteLead,
  getMessages,
} from "../controllers/lead.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { leadSchema } from "../validators/schemas.js";
import { protect } from "../middlewares/auth.middleware.js";
import { contactLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

router.post("/", contactLimiter, validate(leadSchema), createLead);
router.get("/messages", protect, getMessages);
router.get("/", protect, getLeads);
router.get("/:id", protect, getLead);
router.post("/admin", protect, validate(leadSchema), createLead);
router.patch("/:id", protect, updateLead);
router.delete("/:id", protect, deleteLead);

export default router;
