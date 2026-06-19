import GalleryItem from "../models/GalleryItem.model.js";
import Service from "../models/Service.model.js";
import Testimonial from "../models/Testimonial.model.js";
import Founder from "../models/Founder.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getGallery = asyncHandler(async (req, res) => {
  const { category, featured, page = 1, limit = 50 } = req.query;
  const filter = { isPublished: true };
  if (category) filter.category = category;
  if (featured === "true") filter.isFeatured = true;
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    GalleryItem.find(filter).sort({ sortOrder: 1, createdAt: -1 }).skip(skip).limit(Number(limit)),
    GalleryItem.countDocuments(filter),
  ]);
  res.json({ success: true, data: items, pagination: { page: Number(page), limit: Number(limit), total } });
});

export const getFeaturedGallery = asyncHandler(async (_req, res) => {
  const items = await GalleryItem.find({ isPublished: true, isFeatured: true }).sort({ sortOrder: 1 }).limit(6);
  res.json({ success: true, data: items });
});

export const getGalleryAdmin = asyncHandler(async (_req, res) => {
  const items = await GalleryItem.find().sort({ sortOrder: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

export const createGalleryItem = asyncHandler(async (req, res) => {
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl;
  if (!imageUrl) throw new ApiError(400, "imageUrl or image file required.");
  const item = await GalleryItem.create({ ...req.body, imageUrl });
  res.status(201).json({ success: true, data: item });
});

export const updateGalleryItem = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  if (req.file) body.imageUrl = `/uploads/${req.file.filename}`;
  const item = await GalleryItem.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!item) throw new ApiError(404, "Gallery item not found.");
  res.json({ success: true, data: item });
});

export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, "Gallery item not found.");
  res.json({ success: true, message: "Deleted." });
});

export const getServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ isPublished: true }).sort({ sortOrder: 1 });
  res.json({ success: true, data: services });
});

export const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug, isPublished: true });
  if (!service) throw new ApiError(404, "Service not found.");
  res.json({ success: true, data: service });
});

export const getTestimonials = asyncHandler(async (_req, res) => {
  const items = await Testimonial.find({ isPublished: true }).sort({ sortOrder: 1 });
  res.json({ success: true, data: items });
});

export const getFounders = asyncHandler(async (_req, res) => {
  const items = await Founder.find({ isPublished: true }).sort({ sortOrder: 1 });
  res.json({ success: true, data: items });
});

export const getHomeBundle = asyncHandler(async (_req, res) => {
  const [services, testimonials, founders, featuredGallery] = await Promise.all([
    Service.find({ isPublished: true }).sort({ sortOrder: 1 }),
    Testimonial.find({ isPublished: true }).sort({ sortOrder: 1 }),
    Founder.find({ isPublished: true }).sort({ sortOrder: 1 }),
    GalleryItem.find({ isPublished: true, isFeatured: true }).sort({ sortOrder: 1 }).limit(6),
  ]);
  res.json({ success: true, data: { services, testimonials, founders, featuredGallery } });
});
