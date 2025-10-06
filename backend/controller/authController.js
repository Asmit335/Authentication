const UserM = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../services/sendEmail");
//user Register
exports.registerUser = async (req, res) => {
  const { email, password, confirmPassword } = req.body;
  if (!email || !password || !confirmPassword) {
    return res.status(400).json({
      message: "Please fill all the fields.",
    });
  }
  const userExit = await UserM.find({ email });
  if (userExit.length > 0) {
    return res.status(400).json({
      message: "User Email already Existed.",
    });
  }
  const userData = await UserM.create({
    email,
    password: bcrypt.hashSync(password, 10),
    confirmPassword: bcrypt.hashSync(password, 10),
  });
  res.status(200).json({
    message: "Email Register Successfully.",
    data: userData,
  });
};

//read the data
exports.read = async (req, res) => {
  const data = await UserM.find();
  res.status(200).json({
    message: "Read the Email Successfully.",
    data: data,
  });
};

//login user
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "Please fill all the fields.",
    });
  }
  const userExit = await UserM.find({ email });
  if (userExit.length === 0) {
    return res.status(400).json({
      message: "Email is not Registered.",
    });
  }
  //verify password
  const isPasswordMatched = bcrypt.compareSync(password, userExit[0].password);
  if (isPasswordMatched) {
    const token = jwt.sign({ id: userExit[0]._id }, process.env.JWt, {
      expiresIn: "1d",
    });
    res.status(200).json({
      message: "User LogedIn Successfully.",
      token: token,
    });
  } else {
    res.status(400).json({
      message: "Invalid Password.",
    });
  }
};

//forgetpass
exports.forgetPass = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({
      message: "Please Enter Registered Email.",
    });
  }
  const user = await UserM.find({ email });
  if (user.length === 0) {
    return res.status(400).json({
      message: "Email is not registered.",
    });
  }

  //send otp to email
  const otp = Math.floor(1000 + Math.random() * 9000);
  user[0].otp = otp;
  await user[0].save();

  await sendEmail({
    email: email,
    subject: `Your OTP Code is ${otp} to Reset Your Password`,
    message: `Hello,We received a request to reset the password for your account.Your One-Time Password (OTP) is: ${otp}.This code is valid for 10 minutes. Please do not share this OTP with anyone.If you didn’t request a password reset, you can ignore this message.From Support Team`,
  });
  res.status(200).json({
    message: "Reset Password Email is sent successfully.",
  });
};

//verifyOtp
exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({
      message: "Please Enter email and otp",
    });
  }
  const user = await UserM.find({ email });
  if (user.length === 0) {
    return res.status(400).json({
      message: "Email is not registered.",
    });
  }

  if (user[0].otp !== otp) {
    res.status(400).json({
      message: "Please Enter correct OTP.",
    });
  } else {
    //dispose otp
    userExitEmail[0].otp = undefined;
    await userExitEmail[0].save();
    res.status(200).json({
      message: "OTP is correct.",
    });
  }
};

//resetPassword
exports.resetPassword = async (req, res) => {
  const { email, newPassword, confirmPass } = req.body;
  if (!email || !newPassword || !confirmPass) {
    return res.status(400).json({
      message: "Please fill all field.",
    });
  }
  if (newPassword !== confirmPass) {
    return res.status(400).json({
      message: "newpassword and confirmPassword donot matched.",
    });
  }
  const userExitEmail = await User.find({ email });
  if (userExitEmail.length === 0) {
    return res.status(400).json({
      message: "Email is not registered.",
    });
  }

  userExitEmail[0].password = bcrypt.hashSync(newPassword, 10);
  await userExitEmail[0].save();
  res.status(200).json({
    message: "Password Changed Successfully.",
  });
};
