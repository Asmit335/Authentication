const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

exports.mongodb = mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("DAtabase is connected.");
});
