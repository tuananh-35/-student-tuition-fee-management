const mongoose = require("mongoose");

const scheduleSchema =
  new mongoose.Schema({

    className: String,

    date: {
  type: String,
  required: true
},

    startTime: String,

    endTime: String,

    createdBy: String

  });

module.exports = mongoose.model(
  "Schedule",
  scheduleSchema
);