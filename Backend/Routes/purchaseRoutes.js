const express = require("express");
const router = express.Router();

const upload = require("../Middleware/upload");
const { uploadPurchase } = require("../Controller/purchaseController");

router.post("/upload", upload.single("file"), uploadPurchase);

module.exports = router;