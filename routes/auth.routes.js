import { Router } from "express";
import { login, me, logout } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema } from "../validators/schemas.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();
router.post("/login", validate(loginSchema), login);
router.post("/logout", protect, logout);
router.get("/me", protect, me);
export default router;
