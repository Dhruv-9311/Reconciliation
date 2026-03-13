const express = require("express");
const router = express.Router();

const upload = require("../Middleware/upload");
const { auth } = require("../Middleware/auth");
const { uploadPurchase } = require("../Controller/purchaseController");

router.post("/upload", auth, upload.single("file"), uploadPurchase);

module.exports = router;