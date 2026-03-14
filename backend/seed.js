const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const Student = require("./models/Student");
const Course = require("./models/Course");
const Announcement = require("./models/Announcement");

const run = async () => {
  await connectDB();

  await Promise.all([
    Student.deleteMany({}),
    Course.deleteMany({}),
    Announcement.deleteMany({}),
  ]);

  const password = process.env.SEED_STUDENT_PASSWORD || "Password123!";

  const student = await Student.create({
    name: "Demo Student",
    studentId: "23BCS11130",
    email: "student@example.com",
    password,
    semester: 6,
    department: "Computer Science & Engineering",
    mentorName: "Dr. Mentor Name",
    mentorEmail: "mentor@example.com",
  });

  await Course.insertMany([
    {
      subject: "Cloud Computing",
      semester: 6,
      attendance: 90.91,
      studentId: student.studentId,
    },
    {
      subject: "Full Stack Development",
      semester: 6,
      attendance: 95.45,
      studentId: student.studentId,
    },
    {
      subject: "System Design",
      semester: 6,
      attendance: 86.21,
      studentId: student.studentId,
    },
    {
      subject: "Mini Project",
      semester: 6,
      attendance: 87.5,
      studentId: student.studentId,
    },
  ]);

  await Announcement.insertMany([
    {
      title: "IMPORTANT: How to fill Reappear/Improvement Form",
      message:
        "Please check the Examination section for the latest forms and timelines. This is dummy data for the dashboard UI.",
      date: new Date(),
    },
    {
      title: "Library Access Update",
      message:
        "E-Library access has been extended for all students. Use your university email to log in.",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    },
  ]);

  console.log("Seed complete.");
  console.log("Demo credentials:");
  console.log("  identifier: student@example.com (or 23BCS11130)");
  console.log(`  password: ${password}`);
};

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });

