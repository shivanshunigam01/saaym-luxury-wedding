import mongoose from "mongoose";

const invoiceItemSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    qty: { type: Number, required: true, min: 1, default: 1 },
    rate: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceId: { type: String, required: true, unique: true },
    client: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    eventDate: { type: Date, required: true },
    venue: { type: String, default: "" },
    items: { type: [invoiceItemSchema], required: true, min: 1 },
    taxRate: { type: Number, default: 18, min: 0, max: 100 },
    paid: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ["Draft", "Sent", "Partially Paid", "Paid", "Overdue"],
      default: "Draft",
    },
    leadId: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
    pdfUrl: { type: String },
    dueDate: { type: Date },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

invoiceSchema.virtual("subtotal").get(function () {
  return this.items.reduce((s, i) => s + i.qty * i.rate, 0);
});
invoiceSchema.virtual("tax").get(function () {
  return (this.subtotal * this.taxRate) / 100;
});
invoiceSchema.virtual("total").get(function () {
  return this.subtotal + this.tax;
});
invoiceSchema.virtual("due").get(function () {
  return this.total - this.paid;
});

export default mongoose.model("Invoice", invoiceSchema);
