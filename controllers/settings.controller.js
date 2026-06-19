import SiteSettings from "../models/SiteSettings.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

async function getOrCreateSettings() {
  let settings = await SiteSettings.findOne();
  if (!settings) settings = await SiteSettings.create({});
  return settings;
}

export const getSettings = asyncHandler(async (_req, res) => {
  const settings = await getOrCreateSettings();
  res.json({ success: true, data: settings });
});

export const updateSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne();
  if (!settings) settings = await SiteSettings.create(req.body);
  else {
    Object.assign(settings, req.body);
    await settings.save();
  }
  res.json({ success: true, data: settings, message: "Settings saved." });
});

export const uploadBrochure = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "No file uploaded.");
  const url = `/uploads/${req.file.filename}`;
  let settings = await getOrCreateSettings();
  settings.brochureUrl = url;
  await settings.save();
  res.json({ success: true, data: settings, message: "Brochure uploaded." });
});
