const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
router.get("/", async (req, res) => {
  try { const products = await Product.find().sort({ id: 1 }); res.status(200).json(products); }
  catch (error) { res.status(500).json({ message: "Error fetching products", error: error.message }); }
});
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: "Product ID must be a number." });
    const product = await Product.findOne({ id });
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.status(200).json(product);
  } catch (error) { res.status(500).json({ message: "Error fetching product", error: error.message }); }
});
module.exports = router;
