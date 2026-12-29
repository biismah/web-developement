const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { customerName, email, phone, address, items } = req.body;
    if (!customerName || !email || !phone || !address || !Array.isArray(items) || items.length === 0)
      return res.status(400).json({ message: "Customer details and cart items are required." });
    const products = []; let totalAmount = 0;
    for (const item of items) {
      const productId = Number(item.productId), quantity = Number(item.quantity);
      if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 10)
        return res.status(400).json({ message: "Invalid product ID or quantity. Quantity must be 1-10." });
      const product = await Product.findOne({ id: productId });
      if (!product) return res.status(404).json({ message: `Product ${productId} not found.` });
      products.push({ product: product._id, quantity }); totalAmount += product.price * quantity;
    }
    const order = await Order.create({ user: req.user.userId, customerName, email, phone, address, products, totalAmount });
    res.status(201).json({ message: "Order placed successfully.", orderId: order._id, totalAmount });
  } catch (error) { res.status(500).json({ message: "Could not place order.", error: error.message }); }
});
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).populate("products.product", "name price image").sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) { res.status(500).json({ message: "Could not fetch orders.", error: error.message }); }
});
module.exports = router;
