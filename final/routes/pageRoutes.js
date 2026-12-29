
const express = require("express");
const router = express.Router();

// Home page
router.get("/", (req, res) => {
    res.render("index");
});

// Temporary product data.
// Task 3 mein isay MongoDB Product.findById() se replace karenge.
router.get("/products/:id", (req, res) => {

    const product = {
        name: "Lip Butter Balm",
        price: 4500,
        image: "lipcream.jpg",
        category: "Lip Care",
        description: "A vegan lip balm made with shea and murumuru butter.",
        stock: 10
    };

    res.render("product", { product });
});

module.exports = router;
