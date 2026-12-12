
const User = require("../model/userSchema");
const bcrypt = require("bcryptjs");

const addUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const user = new User({
    ...userData,
    password: hashedPassword
  });
  return await user.save();
};

const getAllUsers = async () => {
  return await User.find().select("-password");
};

const getAUser = async (id) => {
  return await User.findById(id).select("-password");
};

const updateUser = async (id, updateData) => {
  if (updateData.password) {
    updateData.password = await bcrypt.hash(updateData.password, 10);
  }

  return await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  }).select("-password");
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id).select("-password");
};

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser
};
