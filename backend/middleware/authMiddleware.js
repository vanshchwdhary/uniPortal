const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ message: "Server misconfiguration: JWT_SECRET missing" });
    }

    const decoded = jwt.verify(token, secret);
    const student = await Student.findById(decoded.id);
    if (!student) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    req.user = student;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, token invalid" });
  }
};

module.exports = protect;

