const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  confirmPassword: {
    type: String,
    required: true,
  },
  otp: {
    type: Number,
  },
});

const UserM = mongoose.model("User", userSchema);
module.exports = UserM;
