const mongoose = require("mongoose");

const purchaseInvoiceSchema = new mongoose.Schema({

  gstin: String,

  supplierGSTIN: String,

  invoiceNo: String,

  invoiceDate: Date,

  taxableValue: Number,

  igst: Number,

  cgst: Number,

  sgst: Number,

  month: String

},{timestamps:true});

module.exports = mongoose.model("PurchaseInvoice", purchaseInvoiceSchema);