import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    http.createServer(app).listen(PORT, () => {
      console.log(`SAAYAM API → http://localhost:${PORT}/api/${process.env.API_VERSION || "v1"}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
