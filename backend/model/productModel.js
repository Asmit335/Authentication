const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  productName: {
    type: String,
    required: true,
  },
  productStatus: {
    type: String,
    required: true,
  },
  productQty: {
    type: Number,
    required: true,
  },
});

const ProductM = mongoose.model("Product", productSchema);
module.exports = ProductM;
