const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


require("dotenv").config();
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const attendanceRoutes =
require("./routes/attendanceRoutes");
const scheduleRoutes =
require("./routes/scheduleRoutes");
const paymentRoutes =
require("./routes/paymentRoutes");
const settingRoutes =
require("./routes/settingRoutes");
const publicRoutes =
require("./routes/publicRoutes");

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});
app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);
app.use(
  "/api/attendance",
  attendanceRoutes
);
app.use(
  "/api/schedules",
  scheduleRoutes
);
app.use(
  "/api/payments",
  paymentRoutes
);
app.use(
  "/api/settings",
  settingRoutes
);
app.use(
  "/api/public",
  publicRoutes
);

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});