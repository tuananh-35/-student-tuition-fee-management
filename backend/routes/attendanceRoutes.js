
const express =
require("express");

const Attendance =
require("../models/Attendance");

const auth =
require("../middleware/auth");

const router =
express.Router();


// ====================
// LẤY TOÀN BỘ ĐIỂM DANH
// ====================

router.get(
  "/",
  auth,
  async (req, res) => {

    try {

      const attendance =
        await Attendance.find()

          .populate(
            "studentId"
          )

          .populate(
            "scheduleId"
          )

          .sort({
            createdAt: -1
          });

      res.json(
        attendance
      );

    } catch (err) {

      console.log(err);

      res.status(500).json({

        message:
          "Lỗi lấy dữ liệu điểm danh"

      });
    }
  }
);


// ====================
// ĐIỂM DANH
// ====================

router.post(
  "/",
  auth,
  async (req, res) => {

    try {

      const {

        studentId,
        scheduleId,
        status

      } = req.body;

      const existing =
        await Attendance.findOne({

          studentId,
          scheduleId

        });

      // Nếu đã điểm danh
      // thì cập nhật

      if (existing) {

        existing.status =
          status;

        await existing.save();

        return res.json({

          message:
            "Đã cập nhật điểm danh"

        });
      }

      // Nếu chưa có
      // thì tạo mới

      const attendance =
        new Attendance({

          studentId,
          scheduleId,
          status

        });

      await attendance.save();

      res.json({

        message:
          "Điểm danh thành công"

      });

    } catch (err) {

      console.log(err);

      res.status(500).json(err);
    }
  }
);


// ====================
// THỐNG KÊ HỌC SINH
// ====================

router.get(
  "/summary/:studentId",
  auth,
  async (req, res) => {

    try {

      const totalPresent =
        await Attendance.countDocuments({

          studentId:
            req.params.studentId,

          status:
            "Đi học"

        });

      const totalAbsent =
        await Attendance.countDocuments({

          studentId:
            req.params.studentId,

          status:
            "Vắng"

        });

      const history =
        await Attendance.find({

          studentId:
            req.params.studentId

        })

          .populate(
            "scheduleId"
          )

          .sort({

            createdAt: -1

          });

      res.json({

        totalPresent,
        totalAbsent,
        history

      });

    } catch (err) {

      console.log(err);

      res.status(500).json(err);
    }
  }
);

module.exports =
router;

