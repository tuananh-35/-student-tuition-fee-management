const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
const Setting = require("../models/Setting");

const auth = require("../middleware/auth");

router.get(
  "/",
  auth,
  async (req, res) => {
    try {
      const payments = await Payment.find()
        .populate("studentId")
        .sort({ paidAt: -1 });

      res.json(payments);
    } catch (err) {
      console.log(err);
      res.status(500).json({
        message: "Lỗi lấy dữ liệu thanh toán"
      });
    }
  }
);

router.post(
  "/",
  auth,
  async (req, res) => {
    try {
      const { studentId, amount } = req.body;
      const parsedAmount = Number(amount);

      if (
        !studentId ||
        !parsedAmount ||
        parsedAmount <= 0
      ) {
        return res.status(400).json({
          message:
            "Vui lòng chọn học sinh và nhập số tiền hợp lệ"
        });
      }

      const payment = new Payment({
        studentId,
        amount: parsedAmount
      });

      await payment.save();

      res.json(payment);
    } catch (err) {
      console.log(err);
      res.status(500).json({
        message:
          "Lỗi khi lưu thanh toán"
      });
    }
  }
);

module.exports = router;