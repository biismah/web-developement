
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Home page
router.get("/", async (req, res, next) => {
    try {
        const products = await Product.find();

        res.render("index", {
            products: products
        });

    } catch (error) {
        next(error);
    }
});

// Single product page
router.get("/products/:id", async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).render("404", {
                message: "Product not found"
            });
        }

        res.render("product", {
            product: product
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(404).render("404", {
                message: "Product not found"
            });
        }

        next(error);
    }
});

module.exports = router;
