const {
  registerUser,
  read,
  loginUser,
  forgetPass,
} = require("../controller/authController");

const express = require("express");
const router = express.Router();

router.route("/").get(read);
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/forget").post(forgetPass);

module.exports = router;
