const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");

router.post("/login", admin.login);

module.exports = router;
