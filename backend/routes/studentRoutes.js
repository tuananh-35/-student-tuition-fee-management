const express = require("express");

const Student = require("../models/Student");

const auth = require("../middleware/auth");

const admin = require("../middleware/admin");

const router = express.Router();


// GET ALL STUDENTS
router.get("/", auth, async (req, res) => {

  const page = Number(req.query.page) || 1;

  const limit = 5;

  const skip = (page - 1) * limit;

  const students = await Student.find()
    .skip(skip)
    .limit(limit);

  const total = await Student.countDocuments();

  res.json({
    students,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  });
});


// CREATE STUDENT
router.post("/", auth, admin, async (req, res) => {

  const student = new Student(req.body);

  await student.save();

  res.json(student);
});


// UPDATE STUDENT
router.put("/:id", auth, admin, async (req, res) => {

  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});


// DELETE STUDENT
router.delete("/:id", auth, admin, async (req, res) => {

  await Student.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Deleted"
  });
});

module.exports = router;