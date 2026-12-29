const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// Task 3: Home page - products are loaded from MongoDB, not hardcoded.
router.get("/", async (req, res, next) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.render("index", { products });
    } catch (error) {
        next(error);
    }
});

// Task 3: Product details by MongoDB _id.
router.get("/products/:id", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { message: "Product not found" });
        }

        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).render("404", { message: "Product not found" });
        }

        res.render("product", { product });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
