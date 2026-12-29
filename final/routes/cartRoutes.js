const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();
const MAX_QTY = 6;
const FREE_SHIPPING_THRESHOLD = 2800;
const SHIPPING_FEE = 200;

function getCart(req) {
    if (!Array.isArray(req.session.cart)) req.session.cart = [];
    return req.session.cart;
}

// Task 4: Add product to the session cart.
router.post("/cart/add/:id", async (req, res, next) => {
    try {
        const productId = req.params.id;
        const quantity = Number(req.body.quantity);

        if (!mongoose.isValidObjectId(productId)) {
            req.flash("error", "Product not found.");
            return res.redirect("/");
        }
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
            req.flash("error", `Quantity must be between 1 and ${MAX_QTY}.`);
            return res.redirect(`/products/${productId}`);
        }

        const product = await Product.findById(productId);
        if (!product) {
            req.flash("error", "Product not found.");
            return res.redirect("/");
        }
        if (product.stock < 1) {
            req.flash("error", "This product is out of stock.");
            return res.redirect(`/products/${productId}`);
        }

        const cart = getCart(req);
        const existing = cart.find(item => item.productId === productId);
        const newQty = (existing ? existing.qty : 0) + quantity;

        if (newQty > MAX_QTY || newQty > product.stock) {
            req.flash("error", "Quantity exceeds the maximum limit or available stock.");
            return res.redirect(`/products/${productId}`);
        }

        if (existing) existing.qty = newQty;
        else cart.push({ productId, qty: quantity });

        req.flash("success", `${product.name} added to cart.`);
        res.redirect(`/products/${productId}`);
    } catch (error) {
        next(error);
    }
});

// Task 5: Cart page. All products are fetched in one $in query.
router.get("/cart", async (req, res, next) => {
    try {
        const cart = getCart(req);
        if (cart.length === 0) {
            return res.render("cart", {
                cartItems: [], subtotal: 0, shipping: 0,
                grandTotal: 0, amountRemaining: FREE_SHIPPING_THRESHOLD
            });
        }

        const ids = cart.map(item => item.productId);
        const products = await Product.find({ _id: { $in: ids } });
        const foundIds = new Set(products.map(product => product._id.toString()));
        const missingItems = cart.filter(item => !foundIds.has(item.productId));

        if (missingItems.length > 0) {
            req.session.cart = cart.filter(item => foundIds.has(item.productId));
            req.flash("error", "A product that was removed from the database was deleted from your cart.");
            return res.redirect("/cart");
        }

        const cartItems = products.map(product => {
            const sessionItem = cart.find(item => item.productId === product._id.toString());
            return {
                product,
                qty: sessionItem.qty,
                lineTotal: product.price * sessionItem.qty
            };
        });

        const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
        const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
        const grandTotal = subtotal + shipping;
        const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

        res.render("cart", {
            cartItems, subtotal, shipping, grandTotal, amountRemaining
        });
    } catch (error) {
        next(error);
    }
});

// Task 6: Update quantity; zero or negative quantity removes the item.
router.post("/cart/update/:id", async (req, res, next) => {
    try {
        const productId = req.params.id;
        const quantity = Number(req.body.quantity);
        const cart = getCart(req);
        const itemIndex = cart.findIndex(item => item.productId === productId);

        if (itemIndex === -1) {
            req.flash("error", "Cart item not found.");
            return res.redirect("/cart");
        }
        if (!Number.isInteger(quantity)) {
            req.flash("error", "Please enter a whole-number quantity.");
            return res.redirect("/cart");
        }
        if (quantity <= 0) {
            cart.splice(itemIndex, 1);
            req.flash("success", "Product removed from cart.");
            return res.redirect("/cart");
        }
        if (quantity > MAX_QTY) {
            req.flash("error", `Maximum quantity per product is ${MAX_QTY}.`);
            return res.redirect("/cart");
        }

        const product = await Product.findById(productId);
        if (!product) {
            cart.splice(itemIndex, 1);
            req.flash("error", "Product no longer exists and was removed from your cart.");
            return res.redirect("/cart");
        }
        if (quantity > product.stock) {
            req.flash("error", `Only ${product.stock} unit(s) are available.`);
            return res.redirect("/cart");
        }

        cart[itemIndex].qty = quantity;
        req.flash("success", "Cart quantity updated.");
        res.redirect("/cart");
    } catch (error) {
        next(error);
    }
});

// Task 6: Remove one product.
router.post("/cart/remove/:id", (req, res) => {
    const cart = getCart(req);
    req.session.cart = cart.filter(item => item.productId !== req.params.id);
    req.flash("success", "Product removed from cart.");
    res.redirect("/cart");
});

// Task 6: Clear the entire cart.
router.post("/cart/clear", (req, res) => {
    req.session.cart = [];
    req.flash("success", "Your cart has been cleared.");
    res.redirect("/cart");
});

module.exports = router;
