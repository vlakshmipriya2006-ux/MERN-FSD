const {
  findAllUsers,
  findUserById,
  updateUser,
  deleteUser: removeUser
} = require("../service/userServices");

const getAllUsers = async (req, res, next) => {
  try {
    const users = await findAllUsers();
    res.status(200).json({
      message: "Users fetched successfully",
      users
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await findUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user
    });
  } catch (error) {
    next(error);
  }
};

const updateUserController = async (req, res, next) => {
  try {
    const allowedFields = ["name", "email", "age", "password", "role"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No fields provided to update"
      });
    }

    if (updates.role !== undefined && req.user.role !== "ADMIN") {
      return res.status(403).json({
        message: "Only ADMIN can change a role"
      });
    }

    const user = await updateUser(req.params.id, updates);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      user
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await removeUser(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser: updateUserController,
  deleteUser
};

