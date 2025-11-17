import mongoose from "mongoose";

const goldPriceSchema = new mongoose.Schema({
  pricePerGram: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  updatedby: { type: String, default: "admin" }, //Admin ID
});

export default mongoose.model("GoldPrice", goldPriceSchema);
