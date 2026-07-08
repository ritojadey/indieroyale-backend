const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: String,
  category: String,
  name: String,
  price: Number,
  oldPrice: Number,
  discount: String,
  img: String,
  size: String,
  productType: String,
  colour: String,
  pattern: String,
  occasion: String,
  fabric: String,
  state: String,

  // ✅ IMPORTANT (for admin panel)
  inStock: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Product", productSchema);