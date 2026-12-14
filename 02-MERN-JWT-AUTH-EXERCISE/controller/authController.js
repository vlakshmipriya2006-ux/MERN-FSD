const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");
const {
  registerUser,
  loginUser
} = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000
};

const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    const safeUser = user.toObject();
    delete safeUser.password;
    
    res.status(201).json({
        message: "User registered successfully",
        user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const result = await loginUser(email, password);

    if (result.error) {
      return res.status(result.status).json({
        message: result.error
      });
    }

    const token = generateToken(result.user._id);

    res.cookie("token", token, cookieOptions);

    const user = result.user.toObject();
    delete user.password;

    res.status(200).json({
      message: "Login successful",
      user
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  res.clearCookie("token", cookieOptions);

  res.status(200).json({
    message: "Logged out successfully"
  });
};

const getMe = (req, res) => {
  res.status(200).json({
    message: "User fetched successfully",
    user: req.user
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe
};