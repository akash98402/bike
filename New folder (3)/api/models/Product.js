
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  price: Number,
  stock: Number,
  minThreshold: Number,
  gstRate: Number,
});

module.exports = mongoose.model('Product', ProductSchema);
