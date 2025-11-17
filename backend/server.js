import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import goldPriceRoutes from "./routes/goldPriceRoutes.js";
import jwelleryRoutes from "./routes/jwelleryRoutes.js"; // your jewelry routes

dotenv.config();
const app = express();

// --- Core middleware for basic functionality ---
app.use(cors());
app.use(express.json());

// --- Database connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// // --- Routes ---
app.use("/api/gold-price", goldPriceRoutes);
app.use("/api/jwellery", jwelleryRoutes);

// --- Root route for testing ---
app.get("/", (req, res) => res.send("Backend running successfully 💍"));

// --- Server start ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));