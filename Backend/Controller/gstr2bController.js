const XLSX = require("xlsx");
const GSTR2BInvoice = require("../Models/GSTR2BInvoice");

exports.uploadGstr2b = async (req,res)=>{

  try{

    const workbook = XLSX.read(req.file.buffer,{type:"buffer"});

    const sheetName = workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json(sheet);

    const invoices = rows.map(row => ({

      supplierGSTIN: row.SupplierGSTIN,
      invoiceNo: row.InvoiceNo,
      invoiceDate: new Date(row.InvoiceDate),
      igst: row.IGST || 0,
      itcAvailable: row.ITCAvailable || "YES"

    }));

    await GSTR2BInvoice.insertMany(invoices);

    res.json({
      message:"GSTR-2B uploaded successfully",
      count: invoices.length
    });

  }catch(err){

    res.status(500).json({message:err.message});

  }

};