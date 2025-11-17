import Jwellery from "../models/Jwellery.js";

//get all jwellery items
export const getJwellery = async (req, res) => {
  try {
    const items = await Jwellery.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new item (admin use)
export const createJwellery = async (req, res) => {
  try {
    const { name, weight, makingCharge, imageUrl, description, category } = req.body;
    if (!name || !weight || !makingCharge) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newItem = await Jwellery.create({
      name,
      weight,
      makingCharge,
      imageUrl,
      description,
      category,
    });
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};