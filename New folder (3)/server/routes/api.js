
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Bill = require('../models/Bill');

// Middleware to check database connection
const checkDbConnection = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: 'Database is not connected. Please check your server console for Atlas connection errors.' 
    });
  }
  next();
};

// Helper to map _id to id for frontend
const mapId = (doc) => {
  const obj = doc.toObject();
  obj.id = obj._id.toString();
  return obj;
};

// --- Products ---
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products.map(mapId));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/products', checkDbConnection, async (req, res) => {
  try {
    // Strip client-side temp ID if present
    const { id, ...productData } = req.body;
    const product = new Product(productData);
    const newProduct = await product.save();
    res.status(201).json(mapId(newProduct));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/products/:id', checkDbConnection, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- Bills ---
router.get('/bills', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 });
    res.json(bills.map(mapId));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/bills', checkDbConnection, async (req, res) => {
  try {
    const { id, ...billData } = req.body;
    const bill = new Bill(billData);
    const newBill = await bill.save();
    res.status(201).json(mapId(newBill));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
