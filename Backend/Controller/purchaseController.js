const XLSX = require("xlsx");
const PurchaseInvoice = require("../Models/PurchaseInvoice");

exports.uploadPurchase = async (req,res)=>{

  try{

    const workbook = XLSX.read(req.file.buffer,{type:"buffer"});

    const sheetName = workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json(sheet);

    const invoices = rows.map(row => ({

      supplierGSTIN: row.SupplierGSTIN,
      invoiceNo: row.InvoiceNo,
      invoiceDate: new Date(row.InvoiceDate),
      taxableValue: row.TaxableValue,
      igst: row.IGST || 0,
      cgst: row.CGST || 0,
      sgst: row.SGST || 0

    }));

    await PurchaseInvoice.insertMany(invoices);

    res.json({
      message:"Purchase register uploaded successfully",
      count: invoices.length
    });

  }catch(err){

    res.status(500).json({message:err.message});

  }

};