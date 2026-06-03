const express = require("express");

const Schedule = require(
  "../models/Schedule"
);
const Attendance = require("../models/Attendance");

const auth = require(
  "../middleware/auth"
);

const admin = require(
  "../middleware/admin"
);

const router = express.Router();


router.post(
  "/",
  auth,
  async (req, res) => {

    try {

      const {

        className,
        date,
        startTime,
        endTime

      } = req.body;

      // VALIDATE

      if (
        !className ||
        !date ||
        !startTime ||
        !endTime
      ) {

        return res.status(400).json({

          message:
            "Vui lòng nhập đầy đủ thông tin"

        });
      }

      const schedule =
        new Schedule({

          className,
          date,
          startTime,
          endTime

        });

      await schedule.save();

      res.json(schedule);

    } catch (err) {

      console.log(err);

      res.status(500).json(err);
    }
  }
);



router.get(
  "/",
  auth,
  async (req, res) => {

    try {

      const schedules =
        await Schedule.find();

      res.json(schedules);

    } catch (err) {

      res.status(500).json(err);
    }
  }
);
router.delete(
  "/:id",
  auth,
  admin,
  async (req, res) => {

    try {

      const scheduleId =
        req.params.id;

      // Xóa toàn bộ điểm danh
      await Attendance.deleteMany({
        scheduleId
      });

      // Xóa lịch học
      await Schedule.findByIdAndDelete(
        scheduleId
      );

      res.json({
        message:
          "Đã xóa lịch học và dữ liệu điểm danh liên quan"
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message:
          "Lỗi khi xóa lịch học"
      });
    }
  }
);

module.exports = router;