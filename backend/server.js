const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const Student = require("./models/Student");
const Course = require("./models/Course");
const Announcement = require("./models/Announcement");

dotenv.config();

const app = express();

app.use(express.json());

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
);

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.get("/api/health", (req, res) => {
  return res.json({ status: "ok" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/student", require("./routes/studentRoutes"));
app.use("/api/student", require("./routes/courseRoutes"));
app.use("/api/announcements", require("./routes/announcementRoutes"));

app.use((req, res) => {
  return res.status(404).json({ message: "Not Found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || err.status || 500;
  return res.status(status).json({ message: err.message || "Server Error" });
});

const PORT = process.env.PORT || 5000;

const envTrue = (value) => {
  const v = String(value || "").toLowerCase();
  return v === "true" || v === "1" || v === "yes";
};

const seedIfNeeded = async ({ force = false } = {}) => {
  const shouldSeed = force || envTrue(process.env.AUTO_SEED);
  if (!shouldSeed) return;

  const existing = await Student.findOne({
    email: "student@example.com",
  });
  if (existing) return;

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

  console.log("Auto-seed complete (demo user, courses, announcements).");
  console.log("Demo credentials:");
  console.log("  identifier: student@example.com (or 23BCS11130)");
  console.log(`  password: ${password}`);
};

const start = async () => {
  try {
    const useInMemory = envTrue(process.env.USE_INMEMORY_DB);
    await connectDB();
    await seedIfNeeded({ force: useInMemory });
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

start();
