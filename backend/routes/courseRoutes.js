const express = require("express");
const { getCourses, getAttendance } = require("../controllers/courseController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/courses", protect, getCourses);
router.get("/attendance", protect, getAttendance);

module.exports = router;

