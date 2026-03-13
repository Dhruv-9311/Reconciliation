const express = require("express");
const router = express.Router();

const {auth} = require("../Middleware/auth");
const {runReconciliation} = require("../Controller/reconcileController");

router.post("/run", auth, runReconciliation);

module.exports = router;