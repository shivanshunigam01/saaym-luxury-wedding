import { Router } from "express";
import { getSettings, updateSettings, uploadBrochure } from "../controllers/settings.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { settingsSchema } from "../validators/schemas.js";
import { protect } from "../middlewares/auth.middleware.js";
import { uploadBrochure as uploadBrochureMw } from "../middlewares/upload.middleware.js";

const router = Router();
router.get("/", getSettings);
router.patch("/", protect, validate(settingsSchema), updateSettings);
router.post("/brochure", protect, uploadBrochureMw, uploadBrochure);
export default router;
