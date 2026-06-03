const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

  fullName: String,

  age: Number,

  gender: String,

  phone: String,

  address: String,

  className: String

});

module.exports = mongoose.model(
  "Student",
  studentSchema
);