import express from "express";
import { getJwellery, createJwellery } from "../controllers/jwelleryController.js";

const router = express.Router();

router.get("/", getJwellery);
router.post("/", createJwellery);

export default router;