
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Database connection singleton for Serverless
let isConnected = false;

const connectDb = async () => {
  if (isConnected) return;
  
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from environment variables');
  }

  try {
    const db = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = db.connections[0].readyState;
    console.log('✅ Connected to MongoDB Atlas');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    throw err;
  }
};

// Middleware to ensure DB is connected before handling request
app.use(async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    res.status(500).json({ message: "Database connection failed", error: err.message });
  }
});

// Import models (Relative to the new api folder)
const Product = require('./models/Product');
const Bill = require('./models/Bill');

// Helper to map _id to id
const mapId = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  obj.id = obj._id.toString();
  return obj;
};

// --- API ROUTES ---

// Products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products.map(mapId));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { id, ...data } = req.body;
    const product = new Product(data);
    const saved = await product.save();
    res.status(201).json(mapId(saved));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Bills
app.get('/api/bills', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 });
    res.json(bills.map(mapId));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/bills', async (req, res) => {
  try {
    const { id, ...data } = req.body;
    const bill = new Bill(data);
    const saved = await bill.save();
    res.status(201).json(mapId(saved));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Export for Vercel
module.exports = app;
