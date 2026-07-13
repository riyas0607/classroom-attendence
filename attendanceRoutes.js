const express = require("express");
const router = express.Router();

const {
  markAttendance,
  updateAttendance,
  getAttendanceByStudent,
  getAttendanceBySession,
} = require("../controllers/attendanceController");

// POST
router.post("/mark", markAttendance);

// PUT
router.put("/update/:id", updateAttendance);

// GET Student Attendance
router.get("/student/:userId", getAttendanceByStudent);

// GET Session Attendance
router.get("/session/:sessionId", getAttendanceBySession);

module.exports = router;