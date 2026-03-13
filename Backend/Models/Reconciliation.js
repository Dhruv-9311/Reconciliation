const mongoose = require("mongoose");

const reconciliationSchema = new mongoose.Schema({

  supplierGSTIN: String,
  invoiceNo: String,

  purchaseIGST: Number,
  gstr2bIGST: Number,

  status: {
    type: String,
    enum: [
      "MATCHED",
      "MISSING_IN_2B",
      "MISSING_IN_PURCHASE",
      "VALUE_MISMATCH",
      "BLOCKED_ITC"
    ]
  }

},{timestamps:true});

module.exports = mongoose.model("Reconciliation", reconciliationSchema);