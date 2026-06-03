const mongoose =
require("mongoose");

const attendanceSchema =
new mongoose.Schema({

  studentId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Student",

    required: true,

  },
  

  scheduleId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Schedule",

    required: true,

  },

  status: {

    type: String,

    enum: [
      "Đi học",
      "Vắng"
    ],

    required: true,

  },

  date: {

    type: String,

    default:
      () =>
        new Date()
        .toLocaleDateString("en-CA")

  }
  
  
},
{
  timestamps: true
}
);

attendanceSchema.index(
  {
    studentId: 1,
    scheduleId: 1
  },
  {
    unique: true
  }
);

module.exports =
mongoose.model(
  "Attendance",
  attendanceSchema
);