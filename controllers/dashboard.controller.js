import Lead from "../models/Lead.model.js";
import Invoice from "../models/Invoice.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getStats = asyncHandler(async (_req, res) => {
  const [leads, invoices] = await Promise.all([
    Lead.find(),
    Invoice.find(),
  ]);

  const totalLeads = leads.length;
  const confirmedBookings = leads.filter((l) => l.status === "Converted").length;
  const pendingEnquiries = leads.filter((l) => l.status === "New" || l.status === "Contacted").length;

  let revenueBooked = 0;
  let collected = 0;
  for (const inv of invoices) {
    const subtotal = inv.items.reduce((s, i) => s + i.qty * i.rate, 0);
    const total = subtotal + (subtotal * inv.taxRate) / 100;
    revenueBooked += total;
    collected += inv.paid;
  }

  res.json({
    success: true,
    data: { totalLeads, confirmedBookings, pendingEnquiries, revenueBooked, collected },
  });
});

export const getRecentLeads = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const leads = await Lead.find().sort({ createdAt: -1 }).limit(limit);
  res.json({
    success: true,
    data: leads.map((l) => ({
      id: l._id.toString(),
      name: l.name,
      venue: l.venue,
      budget: l.budget,
      status: l.status,
      createdAt: l.createdAt.toISOString(),
    })),
  });
});

export const getRecentInvoices = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const invoices = await Invoice.find().sort({ createdAt: -1 }).limit(limit);
  res.json({
    success: true,
    data: invoices.map((inv) => {
      const subtotal = inv.items.reduce((s, i) => s + i.qty * i.rate, 0);
      const total = subtotal + (subtotal * inv.taxRate) / 100;
      return {
        id: inv.invoiceId,
        client: inv.client,
        status: inv.status,
        due: total - inv.paid,
        createdAt: inv.createdAt,
      };
    }),
  });
});
