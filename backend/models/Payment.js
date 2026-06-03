const mongoose =
require("mongoose");

const paymentSchema =
new mongoose.Schema({

  studentId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Student",

    required: true

  },

  amount: {

    type: Number,

    required: true

  },

  paidAt: {

    type: Date,

    default: Date.now

  }

});

module.exports =
mongoose.model(
  "Payment",
  paymentSchema
);