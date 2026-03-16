const express = require("express");
const router = express.Router();

const { getResults } = require("../Controller/reconcileResultsController");

router.get("/results", getResults);

module.exports = router;
