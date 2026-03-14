const Course = require("../models/Course");

const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ studentId: req.user.studentId }).sort({
      subject: 1,
    });
    return res.json({ courses });
  } catch (err) {
    return next(err);
  }
};

const getAttendance = async (req, res, next) => {
  try {
    const attendance = await Course.find({ studentId: req.user.studentId })
      .select("subject semester attendance -_id")
      .sort({ subject: 1 });

    const overallAttendance = attendance.length
      ? Math.round(
          (attendance.reduce((sum, c) => sum + (c.attendance || 0), 0) /
            attendance.length) *
            100,
        ) / 100
      : 0;

    return res.json({ attendance, overallAttendance });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getCourses, getAttendance };

