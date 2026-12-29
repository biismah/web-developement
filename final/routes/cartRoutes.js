

const express = require('express');
const Product = require('../models/Product');
const mongoose = require('mongoose');

const router = express.Router();

const MAX_QTY = 6;
const FREE_SHIPPING = 2800;
const SHIPPING_CHARGE = 200;

// TASK 4: ADD TO CART
router.post('/add/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      req.flash('error', 'Product not found.');
      return res.redirect('/');
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect('/');
    }

    if (product.stock < 1) {
      req.flash('error', `${product.name} is out of stock.`);
      return res.redirect('/');
    }

    const qty = Math.max(1, parseInt(req.body.qty, 10) || 1);

    const cart = req.session.cart || [];
    const existing = cart.find(
      item => item.productId === product.id
    );

    const newQty = (existing ? existing.qty : 0) + qty;
    const limit = Math.min(MAX_QTY, product.stock);

    if (newQty > limit) {
      req.flash('error', `Maximum quantity for ${product.name} is ${limit}.`);
      return res.redirect('/');
    }

    if (existing) {
      existing.qty = newQty;
    } else {
      cart.push({
        productId: product.id,
        qty
      });
    }

    req.session.cart = cart;

    req.flash('success', `${product.name} added to cart`);

    res.redirect('back');

  } catch (error) {
    next(error);
  }
});


// TASK 5: DISPLAY CART
router.get('/', async (req, res, next) => {
  try {
    const cart = req.session.cart || [];

    if (cart.length === 0) {
      return res.render('cart', {
        cartItems: [],
        subtotal: 0,
        shipping: SHIPPING_CHARGE,
        grandTotal: 0,
        freeShippingThreshold: FREE_SHIPPING,
        amountForFreeShipping: FREE_SHIPPING
      });
    }

    // Fetch all products in ONE database query
    const ids = cart.map(item => item.productId);

    const products = await Product.find({
      _id: { $in: ids }
    });

    const cartItems = [];
    const validCart = [];

    // Match products with session cart
    cart.forEach(item => {
      const product = products.find(
        p => p.id === item.productId
      );

      if (!product) {
        req.flash('error', 'A deleted product was removed from your cart.');
        return;
      }

      const qty = Math.min(item.qty, MAX_QTY, product.stock);

      if (qty <= 0) {
        req.flash('error', `${product.name} is no longer available.`);
        return;
      }

      validCart.push({
        productId: product.id,
        qty
      });

      cartItems.push({
        product,
        qty,
        lineTotal: product.price * qty
      });
    });

    // Update session after removing unavailable products
    req.session.cart = validCart;

    // Calculate subtotal
    const subtotal = cartItems.reduce(
      (total, item) => total + item.lineTotal,
      0
    );

    // Calculate shipping
    const shipping =
      subtotal >= FREE_SHIPPING ? 0 : SHIPPING_CHARGE;

    // Calculate grand total
    const grandTotal = subtotal + shipping;

    const amountForFreeShipping = Math.max(
      0,
      FREE_SHIPPING - subtotal
    );

    res.locals.cartCount = validCart.reduce(
      (total, item) => total + item.qty,
      0
    );

    res.render('cart', {
      cartItems,
      subtotal,
      shipping,
      grandTotal,
      freeShippingThreshold: FREE_SHIPPING,
      amountForFreeShipping
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
