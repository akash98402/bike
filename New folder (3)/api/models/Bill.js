
const mongoose = require('mongoose');

const BillItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  quantity: Number,
  price: Number,
  gstRate: Number
});

const BillSchema = new mongoose.Schema({
  id: { type: String, required: true },
  customerName: String,
  customerPhone: String,
  date: { type: Date, default: Date.now },
  items: [BillItemSchema],
  subtotal: Number,
  gstAmount: Number,
  total: Number
});

module.exports = mongoose.model('Bill', BillSchema);
