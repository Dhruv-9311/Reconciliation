const express = require("express");
const router = express.Router();

const {runReconciliation} = require("../Controller/reconcileController");

router.post("/run", runReconciliation);

module.exports = router;