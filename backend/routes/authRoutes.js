const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET || "default_jwt_secret";

if (!process.env.JWT_SECRET) {
  console.warn(
    "Warning: JWT_SECRET is not set. Using a default local secret."
  );
}

const router = express.Router();

router.post("/register", async (req, res) => {

  const { username, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  const user = new User({
    username,
    password: hashedPassword,
    role
  });

  await user.save();

  res.json(user);
});

router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.status(400).json({
      message: "User not found"
    });
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    return res.status(400).json({
      message: "Wrong password"
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    JWT_SECRET
  );

  res.json({
    token,
    role: user.role
  });
});

module.exports = router;