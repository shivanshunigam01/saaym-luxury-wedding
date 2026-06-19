import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, required: true },
    eventDate: { type: Date },
    budget: { type: String },
    venue: { type: String },
    services: { type: String },
    message: { type: String },
    status: {
      type: String,
      enum: ["New", "Contacted", "Follow-up", "Converted", "Lost"],
      default: "New",
    },
    source: { type: String, default: "website" },
    notes: { type: String },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Lead", leadSchema);
