import Invoice from "../models/Invoice.model.js";

export async function generateInvoiceId() {
  const year = new Date().getFullYear();
  const prefix = `SAA-${year}-`;
  const latest = await Invoice.findOne({ invoiceId: new RegExp(`^${prefix}`) })
    .sort({ createdAt: -1 })
    .select("invoiceId");
  const lastNum = latest ? parseInt(latest.invoiceId.split("-")[2], 10) : 0;
  return `${prefix}${String(lastNum + 1).padStart(3, "0")}`;
}
