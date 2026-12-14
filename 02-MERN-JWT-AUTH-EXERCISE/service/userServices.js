const User = require("../model/userSchema");

const createUser = async (userData) => {
  return await User.create(userData);
};

const findUserByEmail = async (email) => {
  return await User.findOne({ email }).select("+password");
};

const findUserById = async (id) => {
  return await User.findById(id);
};

const findAllUsers = async () => {
  return await User.find();
};

const updateUser = async (id, updateData) => {
  const user = await User.findById(id);

  if (!user) return null;

  Object.assign(user, updateData);
  return await user.save();
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findAllUsers,
  updateUser,
  deleteUser
};