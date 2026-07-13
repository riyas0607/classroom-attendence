const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    sessionId: {
      type: String,
      required: true,
    },
    joinTime: {
      type: Date,
      required: true,
    },
    leaveTime: {
      type: Date,
    },
    duration: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["Present", "Absent", "Late"],
      default: "Present",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate attendance
attendanceSchema.index(
  { userId: 1, sessionId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);