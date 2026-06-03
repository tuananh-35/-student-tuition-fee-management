const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema({
  tuitionPerSession: {
    type: Number,
    default: 100000
  }
});

module.exports = mongoose.model(
  "Setting",
  settingSchema
);