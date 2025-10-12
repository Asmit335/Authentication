const express = require("express");
const { createProduct } = require("../controller/productController");
const isAuthenticated = require("../middleware/isAuthenticated");
const restricTO = require("../middleware/restricTO");
const router = express.Router();

router
  .route("/createproduct")
  .post(isAuthenticated, restricTO("admin"), createProduct);

module.exports = router;
