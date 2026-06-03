const express = require("express");
const Setting = require("../models/Setting");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const router = express.Router();

router.get("/", async (req, res) => {

  let setting = await Setting.findOne();

  if (!setting) {

    setting = await Setting.create({
      tuitionPerSession: 100000
    });
  }

  res.json(setting);
});

router.put("/", auth, admin, async (req, res) => {

  let setting = await Setting.findOne();

  if (!setting) {

    setting = await Setting.create(req.body);

  } else {

    setting.tuitionPerSession =
      req.body.tuitionPerSession;

    await setting.save();
  }

  res.json(setting);
});

module.exports = router;