const express = require("express");
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes");
const purchaseRoutes = require("./Routes/purchaseRoutes");
const gstr2bRoutes = require("./Routes/gstr2bRoutes");
const reconcileRoutes = require("./Routes/reconcileRoutes");


const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/purchase", purchaseRoutes);
app.use("/api/gstr2b", gstr2bRoutes);
app.use("/api/reconcile", reconcileRoutes);
app.use("/api/reconcile", require("./Routes/reconcileResultsRoutes"));

module.exports = app;