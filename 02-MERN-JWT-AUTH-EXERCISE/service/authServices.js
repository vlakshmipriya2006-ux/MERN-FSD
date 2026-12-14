const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const registerUser = async (userData) => {
  const { name, email, password, age } = userData;

  return await User.create({
    name,
    email,
    password,
    age,
    role: "USER"
  });
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return { error: "User not found with this email", status: 404 };
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return { error: "Incorrect password", status: 401 };
  }

  return { user };
};

module.exports = {
  registerUser,
  loginUser
};