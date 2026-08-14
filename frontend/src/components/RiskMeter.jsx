import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";
import "../styles/RiskMeter.css";

function RiskMeter({ score, status }) {

let color = "#22c55e";

if (score >= 70) {
    color = "#ef4444";
} else if (score >= 40) {
    color = "#f59e0b";
}

return (
    <div className="risk-card">

    <h3>⚠️ Risk Analysis</h3>

    <div className="risk-circle">

        <CircularProgressbar
        value={score}
        text={`${score}%`}
        styles={buildStyles({
            textColor: "#ffffff",
            pathColor: color,
            trailColor: "#334155",
        })}
        />

    </div>

    <h2 style={{ color }}>{status}</h2>

    </div>
);
}

export default RiskMeter;