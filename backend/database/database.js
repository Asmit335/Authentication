const mongoose = require("mongoose");
const UserM = require("../model/userModel");
const brcypt = require("bcryptjs");

exports.mongodb = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("DAtabase is connected.");

  const isAdminExit = await UserM.findOne({ email: "admin@gmail.com" });
  if (!isAdminExit) {
    await UserM.create({
      email: "admin@gmail.com",
      password: brcypt.hashSync("admin", 10),
      role: "admin",
    });
    console.log("Admin Seeded Successfully.");
  } else {
    console.log("Admin already Seeded Successfully.");
  }
};
