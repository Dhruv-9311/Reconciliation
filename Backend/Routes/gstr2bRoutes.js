const express = require("express");
const router = express.Router();

const upload = require("../Middleware/upload");
const { uploadGstr2b } = require("../Controller/gstr2bController");

router.post("/upload", upload.single("file"), uploadGstr2b);

module.exports = router;
