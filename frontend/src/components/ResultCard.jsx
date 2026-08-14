import React from "react";
import RiskMeter from "./RiskMeter";
import { generatePDF } from "../services/pdfGenerator";
import "../styles/ResultCard.css";
import "../styles/DashboardCard.css";

function ResultCard({ result, showDownload = true }) {

if (!result) return null;

return (
    <div className="result-card">

<h2 className="result-title">

AI Analysis Dashboard

</h2>

<div className="dashboard-grid">

<div className="card">

<RiskMeter
score={result.risk_score}
status={result.status}
/>

</div>

<div className="card">

<h3>📄 Transcript</h3>

<p>

{result.transcript}

</p>

</div>

</div>

<div
className="card"
style={{marginTop:"25px"}}
>

<h3>

📋 Detection Reasons

</h3>

<ul className="reason-list">

{result.reasons.map((reason,index)=>(

<li key={index}>

{reason}

</li>

))}
{showDownload && (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
            className="download-btn"
            onClick={() => generatePDF(result)}
        >
            📄 Download Report
        </button>
    </div>
)}

</ul>

</div>

</div>
);

}

export default ResultCard;