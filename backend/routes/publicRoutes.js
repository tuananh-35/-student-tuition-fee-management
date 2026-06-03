const express = require("express");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const Schedule = require("../models/Schedule");
const Setting = require("../models/Setting");
const Payment = require("../models/Payment");

const router = express.Router();

router.get("/overview", async (req, res) => {

  try {

    const students =
      await Student.find();

    const schedules =
      await Schedule.find()
      .sort({ date: 1 });

    const setting =
      await Setting.findOne();

    const feePerSession =
      setting?.tuitionPerSession ||
      100000;

    const payments = await Payment.find();
    const result = [];

    for (const student of students) {
      const attendances =
        await Attendance.find({
          studentId: student._id
        })
        .populate("scheduleId");

      const present =
        attendances.filter(
          (a) =>
            a.status === "Đi học"
        );

      const totalLessons =
        present.length;

      const totalTuition =
        totalLessons * feePerSession;

      const paidAmount =
        payments
          .filter((p) =>
            p.studentId.equals(student._id)
          )
          .reduce(
            (sum, item) =>
              sum + item.amount,
            0
          );

      const remainingTuition =
        Math.max(
          0,
          totalTuition - paidAmount
        );

      const upcomingSchedules =
        schedules.filter(
          (s) =>
            s.className ===
            student.className
        );

      result.push({
        _id: student._id,
        fullName: student.fullName,
        className: student.className,
        totalLessons,
        tuitionPerSession: feePerSession,
        tuition: totalTuition,
        paidAmount,
        remainingTuition,
        attendanceHistory: attendances,
        upcomingSchedules
      });
    }

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Lỗi lấy dữ liệu",
      error: err.message
    });
  }
});

module.exports = router;