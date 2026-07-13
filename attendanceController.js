const Attendance = require("../models/Attendance");

// POST - Mark Attendance
const markAttendance = async (req, res) => {
  try {
    const { userId, sessionId, joinTime, leaveTime, status } = req.body;

    // Check duplicate attendance
    const existingAttendance = await Attendance.findOne({
      userId,
      sessionId,
    });

    if (existingAttendance) {
      return res.status(400).json({
        message: "Attendance already marked for this session",
      });
    }

    let duration = 0;

    if (leaveTime) {
      const join = new Date(joinTime);
      const leave = new Date(leaveTime);
      duration = Math.floor((leave - join) / (1000 * 60));
    }

    const attendance = await Attendance.create({
      userId,
      sessionId,
      joinTime,
      leaveTime,
      duration,
      status,
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// PUT - Update Attendance
const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found",
      });
    }

    res.status(200).json({
      message: "Attendance updated successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET Attendance by Student
const getAttendanceByStudent = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      userId: req.params.userId,
    });

    res.status(200).json({
      count: attendance.length,
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET Attendance by Session
const getAttendanceBySession = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      sessionId: req.params.sessionId,
    });

    res.status(200).json({
      count: attendance.length,
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  markAttendance,
  updateAttendance,
  getAttendanceByStudent,
  getAttendanceBySession,
};