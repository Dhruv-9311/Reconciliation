import React, { useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

function Dashboard(){

  const [purchaseFile,setPurchaseFile] = useState(null);
  const [gstrFile,setGstrFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("token");

  const uploadPurchase = async () => {

    const formData = new FormData();
    formData.append("file",purchaseFile);
    setMessage("");
    setMessageType("");

    try{

      const res = await axios.post(
        "http://localhost:8000/api/purchase/upload",
        formData
      );

      setMessage(res.data.message);
      setMessageType("success");

    }catch(err){
      setMessage("Purchase upload failed");
      setMessageType("error");
    }
  };

  const uploadGstr2b = async () => {

    const formData = new FormData();
    formData.append("file",gstrFile);
    setMessage("");
    setMessageType("");

    try{

      const res = await axios.post(
        "http://localhost:8000/api/gstr2b/upload",
        formData
      );

      setMessage(res.data.message);
      setMessageType("success");

    }catch(err){
      setMessage("GSTR2B upload failed");
      setMessageType("error");
    }
  };

  const runReconciliation = async () => {
    setMessage("");
    setMessageType("");

    try{

      const res = await axios.post(
        "http://localhost:8000/api/reconcile/run",
        {}
      );

      setMessage(res.data.message);
      setMessageType("success");

    }catch(err){
      setMessage("Reconciliation failed");
      setMessageType("error");
    }
  };

  return(
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-welcome">Welcome to GSTR-2B Reconciliation System</p>
          {message && (
            <div className={`message ${messageType}`}>
              {message}
            </div>
          )}
        </div>
        <button onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }} className="logout-button">Logout</button>
      </div>
      
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h3>📁 Upload Purchase Register</h3>
          <p>Upload your purchase register Excel file for reconciliation.</p>
          <div className="upload-section">
            <div className="file-input-wrapper">
              <input
                type="file"
                className="file-input"
                onChange={(e)=>setPurchaseFile(e.target.files[0])}
                accept=".xlsx,.xls"
                id="purchase-file"
              />
              <label htmlFor="purchase-file" className="file-input-label">
            {purchaseFile ? "✅ File Selected" : "📁 Choose File"}
          </label>
            </div>
            <button 
              onClick={uploadPurchase}
              className="upload-button"
              disabled={!purchaseFile}
            >
              Upload Purchase
            </button>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>📊 Upload GSTR-2B</h3>
          <p>Upload your GSTR-2B file for automatic reconciliation.</p>
          <div className="upload-section">
            <div className="file-input-wrapper">
              <input
                type="file"
                className="file-input"
                onChange={(e)=>setGstrFile(e.target.files[0])}
                accept=".xlsx,.xls"
                id="gstr-file"
              />
              <label htmlFor="gstr-file" className="file-input-label">
                {gstrFile ? "✅ File Selected" : "📁 Choose File"}
              </label>
            </div>
            <button 
              onClick={uploadGstr2b}
              className="upload-button"
              disabled={!gstrFile}
            >
              Upload GSTR2B
            </button>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>🔍 Reconciliation Results</h3>
          <p>View detailed reconciliation results and reports.</p>
          <button onClick={runReconciliation} className="view-button">Run Reconciliation</button>
          <button onClick={() => window.location.href = "/reconciliation"} className="view-button">View Results</button>
        </div>
      </div>
    </div>
  );

}

export default Dashboard;