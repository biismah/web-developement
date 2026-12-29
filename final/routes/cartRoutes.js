
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Add product to cart
router.post("/cart/add/:id", async (req, res, next) => {
    try {
        const productId = req.params.id;
        const quantity = Number(req.body.quantity);

        // Check quantity
        if (
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 6
        ) {
            req.flash("error", "Quantity must be between 1 and 6.");
            return res.redirect(`/products/${productId}`);
        }

        // Find product in database
        const product = await Product.findById(productId);

        if (!product) {
            req.flash("error", "Product not found.");
            return res.redirect("/");
        }

        // Check stock
        if (product.stock <= 0) {
            req.flash("error", "This product is out of stock.");
            return res.redirect(`/products/${productId}`);
        }

        // Initialize session cart
        if (!req.session.cart) {
            req.session.cart = [];
        }

        // Find existing product in cart
        const existingItem = req.session.cart.find(
            item => item.productId === productId
        );

        const currentQuantity = existingItem
            ? existingItem.qty
            : 0;

        const newQuantity = currentQuantity + quantity;

        // Maximum quantity is 6 and cannot exceed stock
        if (newQuantity > 6 || newQuantity > product.stock) {
            req.flash(
                "error",
                "Requested quantity exceeds the allowed limit or available stock."
            );

            return res.redirect(`/products/${productId}`);
        }

        // Update existing item or add new item
        if (existingItem) {
            existingItem.qty = newQuantity;
        } else {
            req.session.cart.push({
                productId: productId,
                qty: quantity
            });
        }

        req.flash("success", `${product.name} added to cart.`);

        // Post/Redirect/Get
        res.redirect(`/products/${productId}`);

    } catch (error) {
        if (error.name === "CastError") {
            req.flash("error", "Product not found.");
            return res.redirect("/");
        }

        next(error);
    }
});

module.exports = router;
