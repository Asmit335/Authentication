const jwt = require("jsonwebtoken");
const UserM = require("../model/userModel");
const isAuthenticated = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(400).json({
      message: "Please Login.",
    });
  }

  jwt.verify(token, process.env.JWT, async (err, decode) => {
    if (err || !decode) {
      return res.status(400).json({
        message: "Invalid Token.",
      });
    }

    const user = await UserM.findOne({ _id: decode.id });
    if (!user) {
      return res.status(400).json({
        message: "User doesnot exit with the id/token.",
      });
    }
    req.userr = user;
    next();
  });
};

module.exports = isAuthenticated;
