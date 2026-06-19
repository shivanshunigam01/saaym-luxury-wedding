import { Router } from "express";
import {
  getInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
  deleteInvoice,
} from "../controllers/invoice.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { invoiceSchema } from "../validators/schemas.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(protect);

router.get("/", getInvoices);
router.get("/:id", getInvoice);
router.post("/", validate(invoiceSchema), createInvoice);
router.patch("/:id", updateInvoice);
router.delete("/:id", deleteInvoice);

export default router;
