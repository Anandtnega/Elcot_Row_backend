const express = require("express");
const router = express.Router();
const { getUlbData } = require("../controllers/ulbController");

router.get("/ulb", getUlbData);

module.exports = router;
