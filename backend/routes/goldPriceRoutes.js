import express from "express";
import { getGoldPrice, postGoldPrice } from "../controllers/goldPriceController.js";

const router = express.Router();

router.get("/", getGoldPrice);
router.post("/", postGoldPrice);

export default router;