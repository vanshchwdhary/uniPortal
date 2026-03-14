const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const signToken = (student) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    const err = new Error("JWT_SECRET is not set");
    err.status = 500;
    throw err;
  }
  return jwt.sign({ id: student._id }, secret, { expiresIn: "7d" });
};

const register = async (req, res, next) => {
  try {
    const {
      name,
      studentId,
      email,
      password,
      semester,
      department,
      mentorName,
      mentorEmail,
    } = req.body || {};

    if (!name || !studentId || !email || !password) {
      return res.status(400).json({
        message: "name, studentId, email, password are required",
      });
    }

    const existing = await Student.findOne({
      $or: [
        { email: String(email).toLowerCase() },
        { studentId: String(studentId).toUpperCase() },
      ],
    });
    if (existing) {
      return res.status(409).json({ message: "Student already exists" });
    }

    const student = await Student.create({
      name,
      studentId,
      email,
      password,
      semester,
      department,
      mentorName,
      mentorEmail,
    });

    const token = signToken(student);
    const safeStudent = await Student.findById(student._id);

    return res.status(201).json({ token, student: safeStudent });
  } catch (err) {
    return next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { identifier, email, studentId, password } = req.body || {};
    const idValue = identifier || email || studentId;

    if (!idValue || !password) {
      return res
        .status(400)
        .json({ message: "identifier and password are required" });
    }

    const raw = String(idValue).trim();
    const query = raw.includes("@")
      ? { email: raw.toLowerCase() }
      : { studentId: raw.toUpperCase() };

    const student = await Student.findOne(query).select("+password");
    if (!student) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const ok = await student.comparePassword(String(password));
    if (!ok) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken(student);
    const safeStudent = await Student.findById(student._id);
    return res.json({ token, student: safeStudent });
  } catch (err) {
    return next(err);
  }
};

module.exports = { register, login };

