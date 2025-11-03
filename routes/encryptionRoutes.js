const express = require("express");
const { getEncrypt, getDecrypt } = require("../controllers/encryptionController");
const router = express.Router();


router.get("/encrypt", getEncrypt);
router.get("/decrypt", getDecrypt);

module.exports = router;

