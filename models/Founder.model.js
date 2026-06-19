import mongoose from "mongoose";

const founderSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, sparse: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    imageUrl: { type: String, required: true },
    creds: [{ type: String }],
    bio: { type: String },
    fullStory: { type: String },
    sortOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Founder", founderSchema);
