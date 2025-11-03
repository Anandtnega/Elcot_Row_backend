const express = require("express");
const {
  getProduct,
  sendLayerDetails,
  getLayerDetails,
} = require("../controllers/productController");
const router = express.Router();

router.route("/product").get(getProduct);

router.route("/fetchLayerDetails").post(getLayerDetails);
router.route("/sendLayerDetails").post(sendLayerDetails);

module.exports = router;
