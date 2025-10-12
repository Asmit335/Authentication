const ProductM = require("../model/productModel");

exports.createProduct = async (req, res) => {
  const { productName, productStatus, productQty } = req.body;
  if (!productName || !productStatus || !productQty) {
    return res.status(400).json({
      message: "Please fill all the details.",
    });
  }
  await ProductM.create({
    productName,
    productStatus,
    productQty,
  });
  res.status(200).json({
    message: "Product Created Successfully.",
  });
};
