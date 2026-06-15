const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/checkout', protect, async (req, res) => {
  try {
    const { items } = req.body;
    let totalAmount = 0;

    for (let item of items) {
      const prod = await Product.findById(item.product);
      if (!prod || prod.stock < item.quantity) {
        return res.status(400).json({ message: `Product out of stock.` });
      }
      totalAmount += prod.price * item.quantity;
      prod.stock -= item.quantity;
      await prod.save();
    }

    const order = await Order.create({ user: req.user.id, items, totalAmount });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;