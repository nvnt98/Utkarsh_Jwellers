import GoldPrice from "../models/GoldPrice.js";

//get latest gold price
export const getGoldPrice = async(req, res) => {
    try{
        const latest = await GoldPrice.findOne().sort({date : -1});
        res.json(latest || {message:"No Price Found Yet"});

    } catch (err) {
        res.status(500).json({error:err.message});
    }
}

// Add new gold price

export const postGoldPrice = async (req,res) => {
    try{
        const {pricePerGram, updatedby} = req.body;
        if(!pricePerGram){
            return res.status(400).json({error:"Price per gram is required"});
        }
        const newPrice = await GoldPrice.create({
            pricePerGram,
            updatedby
        });
        res.status(201).json(newPrice);

    } catch (err) {
        res.status(500).json({error:err.message});
    }
};