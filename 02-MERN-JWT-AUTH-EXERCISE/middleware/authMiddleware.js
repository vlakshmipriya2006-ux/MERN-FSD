const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Not authorized, please login"
      });
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Token expired, please login again" });
      }

      return res.status(401).json({ message: "Invalid token" });
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: ADMIN role required"
      });
    }

    next();
  };
};

const ownProfileOrAdmin = (req, res, next) => {
  if (
    req.user.role !== "ADMIN" &&
    req.user._id.toString() !== req.params.id
  ) {
    return res.status(403).json({
      message: "Access denied: you can only access your own profile"
    });
  }

  next();
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin
};