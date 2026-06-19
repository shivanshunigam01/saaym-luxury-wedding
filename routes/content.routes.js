import { Router } from "express";
import {
  getGallery,
  getFeaturedGallery,
  getGalleryAdmin,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  getServices,
  getServiceBySlug,
  getTestimonials,
  getFounders,
  getHomeBundle,
} from "../controllers/content.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const galleryRouter = Router();
galleryRouter.get("/", getGallery);
galleryRouter.get("/featured", getFeaturedGallery);
galleryRouter.get("/admin", protect, getGalleryAdmin);
galleryRouter.post("/", protect, uploadImage, createGalleryItem);
galleryRouter.patch("/:id", protect, uploadImage, updateGalleryItem);
galleryRouter.delete("/:id", protect, deleteGalleryItem);

const contentRouter = Router();
contentRouter.get("/home", getHomeBundle);
contentRouter.get("/services", getServices);
contentRouter.get("/services/:slug", getServiceBySlug);
contentRouter.get("/testimonials", getTestimonials);
contentRouter.get("/founders", getFounders);

export { galleryRouter, contentRouter };
