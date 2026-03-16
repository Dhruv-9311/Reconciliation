import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/reconciliation.css";

function Reconciliation() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  const token = localStorage.getItem("token");

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8000/api/reconcile/results");
      setResults(res.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch reconciliation results");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "MATCHED": return "#28a745";
      case "MISSING_IN_2B": return "#dc3545";
      case "MISSING_IN_PURCHASE": return "#ffc107";
      case "VALUE_MISMATCH": return "#fd7e14";
      case "BLOCKED_ITC": return "#6f42c1";
      default: return "#6c757d";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "MATCHED": return "✅";
      case "MISSING_IN_2B": return "❌";
      case "MISSING_IN_PURCHASE": return "⚠️";
      case "VALUE_MISMATCH": return "⚡";
      case "BLOCKED_ITC": return "🚫";
      default: return "❓";
    }
  };

  const filteredResults = filter === "ALL" ? results : results.filter(r => r.status === filter);

  const statusCounts = {
    ALL: results.length,
    MATCHED: results.filter(r => r.status === "MATCHED").length,
    MISSING_IN_2B: results.filter(r => r.status === "MISSING_IN_2B").length,
    MISSING_IN_PURCHASE: results.filter(r => r.status === "MISSING_IN_PURCHASE").length,
    VALUE_MISMATCH: results.filter(r => r.status === "VALUE_MISMATCH").length,
    BLOCKED_ITC: results.filter(r => r.status === "BLOCKED_ITC").length,
  };

  return (
    <div className="reconciliation-container">
      <div className="reconciliation-header">
        <div>
          <h1 className="reconciliation-title">Reconciliation Results</h1>
          <p className="reconciliation-subtitle">Detailed comparison between Purchase Register and GSTR-2B</p>
        </div>
        <button onClick={() => window.location.href = "/dashboard"} className="back-button">
          ← Back to Dashboard
        </button>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card total">
          <h3>Total Records</h3>
          <div className="count">{statusCounts.ALL}</div>
        </div>
        <div className="summary-card matched">
          <h3>✅ Matched</h3>
          <div className="count">{statusCounts.MATCHED}</div>
        </div>
        <div className="summary-card missing-2b">
          <h3>❌ Missing in 2B</h3>
          <div className="count">{statusCounts.MISSING_IN_2B}</div>
        </div>
        <div className="summary-card missing-purchase">
          <h3>⚠️ Missing in Purchase</h3>
          <div className="count">{statusCounts.MISSING_IN_PURCHASE}</div>
        </div>
        <div className="summary-card mismatch">
          <h3>⚡ Value Mismatch</h3>
          <div className="count">{statusCounts.VALUE_MISMATCH}</div>
        </div>
        <div className="summary-card blocked">
          <h3>🚫 Blocked ITC</h3>
          <div className="count">{statusCounts.BLOCKED_ITC}</div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="filter-section">
        <h3>Filter Results</h3>
        <div className="filter-buttons">
          {Object.keys(statusCounts).map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
            >
              {status.replace(/_/g, ' ')} ({statusCounts[status]})
            </button>
          ))}
        </div>
      </div>

      {/* Results Table */}
      <div className="results-section">
        <h3>Reconciliation Details</h3>
        {loading ? (
          <div className="loading">Loading results...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <div className="table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Supplier GSTIN</th>
                  <th>Invoice Number</th>
                  <th>Purchase IGST</th>
                  <th>GSTR-2B IGST</th>
                  <th>Difference</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((result, index) => (
                  <tr key={index} className="result-row">
                    <td className="status-cell" style={{ color: getStatusColor(result.status) }}>
                      <span className="status-icon">{getStatusIcon(result.status)}</span>
                      <span className="status-text">{result.status.replace(/_/g, ' ')}</span>
                    </td>
                    <td className="gstin-cell">{result.supplierGSTIN}</td>
                    <td className="invoice-cell">{result.invoiceNo}</td>
                    <td className="amount-cell">₹{result.purchaseIGST?.toLocaleString() || 0}</td>
                    <td className="amount-cell">₹{result.gstr2bIGST?.toLocaleString() || 0}</td>
                    <td className="difference-cell">
                      {result.purchaseIGST && result.gstr2bIGST ? (
                        <span style={{ color: result.purchaseIGST === result.gstr2bIGST ? '#28a745' : '#dc3545' }}>
                          ₹{Math.abs(result.purchaseIGST - result.gstr2bIGST).toLocaleString()}
                        </span>
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                    <td className="details-cell">
                      <div className="status-details">
                        {result.status === "MATCHED" && "Perfect match"}
                        {result.status === "MISSING_IN_2B" && "Invoice not found in GSTR-2B"}
                        {result.status === "MISSING_IN_PURCHASE" && "Invoice not in purchase register"}
                        {result.status === "VALUE_MISMATCH" && "IGST values don't match"}
                        {result.status === "BLOCKED_ITC" && "ITC blocked in GSTR-2B"}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reconciliation;
