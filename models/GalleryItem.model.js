import mongoose from "mongoose";

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    category: {
      type: String,
      enum: ["Haldi", "Mehndi", "Sangeet", "Wedding", "Reception", "Destination", "General"],
      default: "General",
    },
    imageUrl: { type: String, required: true },
    thumbnailUrl: { type: String },
    alt: { type: String, default: "" },
    sortOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("GalleryItem", galleryItemSchema);
