import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.model.js";
import Lead from "../models/Lead.model.js";
import Invoice from "../models/Invoice.model.js";
import Service from "../models/Service.model.js";
import Testimonial from "../models/Testimonial.model.js";
import Founder from "../models/Founder.model.js";
import SiteSettings from "../models/SiteSettings.model.js";

dotenv.config();

const services = [
  { slug: "wedding-planning", title: "Wedding Planning", icon: "Sparkles", short: "End-to-end planning, vendor curation, budget mastery.", sortOrder: 1 },
  { slug: "wedding-decor", title: "Wedding Décor & Design", icon: "Flower2", short: "Bespoke design language, florals, drapes and architecture.", sortOrder: 2 },
  { slug: "pre-wedding", title: "Pre-Wedding Functions", icon: "PartyPopper", short: "Haldi, Mehndi, Sangeet — intimate yet grand.", sortOrder: 3 },
  { slug: "hospitality", title: "Hospitality & Guest Management", icon: "Hotel", short: "Concierge-grade guest experience from arrival to farewell.", sortOrder: 4 },
  { slug: "entertainment", title: "Entertainment Management", icon: "Music2", short: "Artists, DJs, choreography and live experiences.", sortOrder: 5 },
  { slug: "destination", title: "Destination Weddings", icon: "Plane", short: "Palaces, beaches, vineyards — anywhere in the world.", sortOrder: 6 },
];

async function seed() {
  await connectDB();
  console.log("Seeding database...");

  await Promise.all([
    User.deleteMany({}),
    Lead.deleteMany({}),
    Invoice.deleteMany({}),
    Service.deleteMany({}),
    Testimonial.deleteMany({}),
    Founder.deleteMany({}),
    SiteSettings.deleteMany({}),
  ]);

  await User.create({
    name: "SAAYAM Admin",
    email: process.env.ADMIN_EMAIL || "info@saayam.design",
    password: process.env.ADMIN_PASSWORD || "saayam2026",
    role: "admin",
  });

  await Lead.insertMany([
    { name: "Ananya Mehra", email: "ananya@example.com", phone: "+91 9876543210", eventDate: new Date("2026-11-22"), budget: "₹85,00,000", venue: "Udaipur", services: "Full Planning + Décor", message: "5-day wedding for 350 guests", status: "Converted", createdAt: new Date(Date.now() - 86400000 * 12) },
    { name: "Devansh Kapoor", email: "devansh@example.com", phone: "+91 9988776655", eventDate: new Date("2026-12-15"), budget: "₹45,00,000", venue: "Goa", services: "Décor + Hospitality", status: "Follow-up", createdAt: new Date(Date.now() - 86400000 * 5) },
    { name: "Riya Mehta", email: "riya@example.com", phone: "+91 9123456780", eventDate: new Date("2027-02-08"), budget: "₹1,20,00,000", venue: "Delhi", services: "Destination Wedding", message: "Looking for a palace wedding", status: "Contacted", createdAt: new Date(Date.now() - 86400000 * 2) },
    { name: "Karan Singh", email: "karan@example.com", phone: "+91 9876501234", eventDate: new Date("2026-10-01"), budget: "₹30,00,000", venue: "Jaipur", services: "Décor", status: "New", createdAt: new Date() },
  ]);

  await Invoice.create({
    invoiceId: "SAA-2026-001",
    client: "Ananya Mehra",
    email: "ananya@example.com",
    phone: "+91 9876543210",
    eventDate: new Date("2026-11-22"),
    venue: "Taj Lake Palace, Udaipur",
    items: [
      { description: "Wedding Planning Retainer", qty: 1, rate: 500000 },
      { description: "Mandap Design & Floral Installation", qty: 1, rate: 1200000 },
      { description: "Sangeet Stage & Lighting", qty: 1, rate: 650000 },
      { description: "Hospitality (350 guests x 3 nights)", qty: 1, rate: 900000 },
    ],
    taxRate: 18,
    paid: 1500000,
    status: "Partially Paid",
    createdAt: new Date(Date.now() - 86400000 * 10),
  });

  await Service.insertMany(services);

  await Testimonial.insertMany([
    { name: "Ananya & Karan", role: "Udaipur, 2025", text: "SAAYAM turned our wedding into a five-day film. Every frame felt intentional, every guest felt at home.", sortOrder: 1 },
    { name: "Riya Mehta", role: "Mother of the Bride", text: "I cried at the mandap — not from emotion alone, but from how breathtakingly beautiful Sneha's design was.", sortOrder: 2 },
    { name: "Devansh & Tara", role: "Goa Destination", text: "Shivanshu's team ran the production like a Swiss watch. We were guests at our own wedding.", sortOrder: 3 },
    { name: "The Kapoors", role: "Delhi Reception", text: "Beyond just decor — they handled families, vendors, logistics. A truly luxury experience.", sortOrder: 4 },
  ]);

  await Founder.insertMany([
    { slug: "sneha-shukla", name: "Sneha Shukla", role: "Founder", imageUrl: "/uploads/sneha.jpg", creds: ["B.Com, LLB", "Luxury Event Design Specialist"], bio: "Sneha is the creative soul of SAAYAM.", sortOrder: 1 },
    { slug: "shivanshu-pandey", name: "Shivanshu Pandey", role: "Co-Founder", imageUrl: "/uploads/shivanshu.jpg", creds: ["MBA — Business Management"], bio: "Shivanshu is the operational backbone of SAAYAM.", sortOrder: 2 },
  ]);

  await SiteSettings.create({
    phone: "+91 8882675209",
    phoneRaw: "918882675209",
    email: "info@saayam.design",
    instagram: "@saayam.design",
    instagramUrl: "https://instagram.com/saayam.design",
    address: "Mayur Vihar Phase-1, New Delhi, 110091",
    brochureUrl: "/saayam-wedding-planning-brochure.pdf",
    brochureName: "SAAYAM-Wedding-Planning.pdf",
  });

  console.log("Seed complete.");
  console.log(`Admin login: ${process.env.ADMIN_EMAIL || "info@saayam.design"} / ${process.env.ADMIN_PASSWORD || "saayam2026"}`);
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
