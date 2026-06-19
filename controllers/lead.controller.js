import Lead from "../models/Lead.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const mapLead = (l) => ({
  id: l._id.toString(),
  _id: l._id.toString(),
  name: l.name,
  email: l.email,
  phone: l.phone,
  eventDate: l.eventDate ? l.eventDate.toISOString().slice(0, 10) : undefined,
  budget: l.budget,
  venue: l.venue,
  services: l.services,
  message: l.message,
  status: l.status,
  notes: l.notes,
  createdAt: l.createdAt.toISOString(),
});

export const createLead = asyncHandler(async (req, res) => {
  const body = { ...req.body, status: req.body.status || "New" };
  if (body.eventDate && typeof body.eventDate === "string" && body.eventDate) {
    body.eventDate = new Date(body.eventDate);
  } else if (!body.eventDate) {
    delete body.eventDate;
  }
  const lead = await Lead.create(body);
  res.status(201).json({
    success: true,
    message: "Enquiry received — we'll be in touch within 24 hours.",
    data: mapLead(lead),
  });
});

export const getLeads = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 50, hasMessage } = req.query;
  const filter = {};
  if (status && status !== "All") filter.status = status;
  if (hasMessage === "true") filter.message = { $exists: true, $nin: [null, ""] };
  if (search) {
    filter.$or = [
      { name: new RegExp(search, "i") },
      { email: new RegExp(search, "i") },
      { phone: new RegExp(search, "i") },
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [leads, total] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Lead.countDocuments(filter),
  ]);
  res.json({
    success: true,
    data: leads.map(mapLead),
    pagination: { page: Number(page), limit: Number(limit), total },
  });
});

export const getMessages = asyncHandler(async (req, res) => {
  req.query.hasMessage = "true";
  return getLeads(req, res);
});

export const getLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw new ApiError(404, "Lead not found.");
  res.json({ success: true, data: mapLead(lead) });
});

export const updateLead = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  if (body.eventDate && typeof body.eventDate === "string") body.eventDate = new Date(body.eventDate);
  const lead = await Lead.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
  if (!lead) throw new ApiError(404, "Lead not found.");
  res.json({ success: true, data: mapLead(lead) });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw new ApiError(404, "Lead not found.");
  res.json({ success: true, message: "Lead deleted." });
});
