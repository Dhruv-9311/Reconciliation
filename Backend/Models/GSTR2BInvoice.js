const mongoose = require("mongoose");

const gstr2bSchema = new mongoose.Schema({

  supplierGSTIN: {
    type: String,
    required: true
  },

  invoiceNo: {
    type: String,
    required: true
  },

  invoiceDate: {
    type: Date,
    required: true
  },
  taxableValue: {
    type: Number,
    default: 0
  },

  igst: {
    type: Number,
    default: 0
  },

  itcAvailable: {
    type: String,
    enum: ["YES","NO"],
    default: "YES"
  }

},{timestamps:true});

module.exports = mongoose.model("GSTR2BInvoice", gstr2bSchema);