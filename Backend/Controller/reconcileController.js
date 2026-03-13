const Purchase = require("../Models/PurchaseInvoice");
const GSTR2B = require("../Models/GSTR2BInvoice");
const Reconciliation = require("../Models/Reconciliation");

exports.runReconciliation = async (req,res)=>{

  try{

    const purchases = await Purchase.find();
    const gstr2b = await GSTR2B.find();

    const results = [];

    const gstrMap = new Map();

    gstr2b.forEach(inv=>{
      const key = inv.supplierGSTIN + "-" + inv.invoiceNo;
      gstrMap.set(key,inv);
    });

    for(const p of purchases){

      const key = p.supplierGSTIN + "-" + p.invoiceNo;

      const g = gstrMap.get(key);

      if(!g){

        results.push({
          supplierGSTIN:p.supplierGSTIN,
          invoiceNo:p.invoiceNo,
          purchaseIGST:p.igst,
          status:"MISSING_IN_2B"
        });

      }else{

        if(g.itcAvailable === "NO"){

          results.push({
            supplierGSTIN:p.supplierGSTIN,
            invoiceNo:p.invoiceNo,
            purchaseIGST:p.igst,
            gstr2bIGST:g.igst,
            status:"BLOCKED_ITC"
          });

        }else if(p.igst !== g.igst){

          results.push({
            supplierGSTIN:p.supplierGSTIN,
            invoiceNo:p.invoiceNo,
            purchaseIGST:p.igst,
            gstr2bIGST:g.igst,
            status:"VALUE_MISMATCH"
          });

        }else{

          results.push({
            supplierGSTIN:p.supplierGSTIN,
            invoiceNo:p.invoiceNo,
            purchaseIGST:p.igst,
            gstr2bIGST:g.igst,
            status:"MATCHED"
          });

        }

      }

    }

    await Reconciliation.insertMany(results);

    res.json({
      message:"Reconciliation completed",
      total:results.length
    });

  }catch(err){

    res.status(500).json({message:err.message});

  }

};