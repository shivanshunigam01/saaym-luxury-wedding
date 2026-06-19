import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    icon: { type: String, default: "Sparkles" },
    short: { type: String, required: true },
    heroImage: { type: String },
    intro: { type: String },
    inclusions: [{ type: String }],
    sortOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
