import Invoice from "../models/Invoice.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateInvoiceId } from "../utils/generateInvoiceId.js";

const mapInvoice = (inv) => {
  const obj = inv.toObject({ virtuals: true });
  return {
    id: obj.invoiceId,
    invoiceId: obj.invoiceId,
    _id: obj._id.toString(),
    client: obj.client,
    email: obj.email,
    phone: obj.phone,
    eventDate: obj.eventDate ? new Date(obj.eventDate).toISOString().slice(0, 10) : "",
    venue: obj.venue,
    items: obj.items,
    taxRate: obj.taxRate,
    paid: obj.paid,
    status: obj.status,
    subtotal: obj.subtotal,
    tax: obj.tax,
    total: obj.total,
    due: obj.due,
    createdAt: obj.createdAt,
  };
};

export const getInvoices = asyncHandler(async (_req, res) => {
  const invoices = await Invoice.find().sort({ createdAt: -1 });
  res.json({ success: true, data: invoices.map(mapInvoice) });
});

export const getInvoice = asyncHandler(async (req, res) => {
  const inv = await Invoice.findOne({
    $or: [{ _id: req.params.id }, { invoiceId: req.params.id }],
  });
  if (!inv) throw new ApiError(404, "Invoice not found.");
  res.json({ success: true, data: mapInvoice(inv) });
});

export const createInvoice = asyncHandler(async (req, res) => {
  const body = { ...req.body, createdBy: req.user?._id };
  if (!body.invoiceId) body.invoiceId = await generateInvoiceId();
  if (typeof body.eventDate === "string") body.eventDate = new Date(body.eventDate);
  const inv = await Invoice.create(body);
  res.status(201).json({ success: true, data: mapInvoice(inv) });
});

export const updateInvoice = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  delete body.invoiceId;
  if (body.eventDate && typeof body.eventDate === "string") body.eventDate = new Date(body.eventDate);
  const inv = await Invoice.findOneAndUpdate(
    { $or: [{ _id: req.params.id }, { invoiceId: req.params.id }] },
    body,
    { new: true, runValidators: true }
  );
  if (!inv) throw new ApiError(404, "Invoice not found.");
  res.json({ success: true, data: mapInvoice(inv) });
});

export const deleteInvoice = asyncHandler(async (req, res) => {
  const inv = await Invoice.findOneAndDelete({
    $or: [{ _id: req.params.id }, { invoiceId: req.params.id }],
  });
  if (!inv) throw new ApiError(404, "Invoice not found.");
  res.json({ success: true, message: "Invoice deleted." });
});
