const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true, trim: true },
    semester: { type: Number, required: true, min: 1 },
    attendance: { type: Number, required: true, min: 0, max: 100 },
    studentId: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      index: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", courseSchema);

