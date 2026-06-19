import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    phone: { type: String, default: "+91 8882675209" },
    phoneRaw: { type: String, default: "918882675209" },
    email: { type: String, default: "info@saayam.design" },
    instagram: { type: String, default: "@saayam.design" },
    instagramUrl: { type: String, default: "https://instagram.com/saayam.design" },
    address: { type: String, default: "Mayur Vihar Phase-1, New Delhi, 110091" },
    brochureUrl: { type: String },
    brochureName: { type: String, default: "SAAYAM-Wedding-Planning.pdf" },
    siteName: { type: String, default: "SAAYAM" },
    tagline: { type: String, default: "Beyond Just Decor" },
  },
  { timestamps: true }
);

export default mongoose.model("SiteSettings", siteSettingsSchema);
