import mongoose from "mongoose";

const jwellerySchema = new mongoose.Schema({
  name: { type: String, required: true },
  weight: { type: Number, required: true },
  makingCharge: { type: Number, required: true },
  imageUrl: String,
  description: String,
  category: String,
});

export default mongoose.model("Jwellery", jwellerySchema);