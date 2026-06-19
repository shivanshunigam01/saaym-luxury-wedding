import Joi from "joi";

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

export const leadSchema = Joi.object({
  name: Joi.string().trim().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().trim().required(),
  eventDate: Joi.alternatives().try(Joi.date(), Joi.string().allow("")).optional(),
  budget: Joi.string().allow("").optional(),
  venue: Joi.string().allow("").optional(),
  services: Joi.string().allow("").optional(),
  message: Joi.string().allow("").optional(),
  status: Joi.string().valid("New", "Contacted", "Follow-up", "Converted", "Lost").optional(),
  notes: Joi.string().allow("").optional(),
});

export const invoiceSchema = Joi.object({
  invoiceId: Joi.string().optional(),
  client: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  eventDate: Joi.alternatives().try(Joi.date(), Joi.string()).required(),
  venue: Joi.string().allow("").optional(),
  items: Joi.array()
    .items(
      Joi.object({
        description: Joi.string().required(),
        qty: Joi.number().min(1).required(),
        rate: Joi.number().min(0).required(),
      })
    )
    .min(1)
    .required(),
  taxRate: Joi.number().min(0).max(100).optional(),
  paid: Joi.number().min(0).optional(),
  status: Joi.string().valid("Draft", "Sent", "Partially Paid", "Paid", "Overdue").optional(),
});

export const settingsSchema = Joi.object({
  phone: Joi.string().optional(),
  phoneRaw: Joi.string().optional(),
  email: Joi.string().email().optional(),
  instagram: Joi.string().optional(),
  instagramUrl: Joi.string().optional(),
  address: Joi.string().optional(),
  brochureUrl: Joi.string().optional(),
  brochureName: Joi.string().optional(),
  siteName: Joi.string().optional(),
  tagline: Joi.string().optional(),
});
