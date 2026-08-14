import React, { useEffect, useState } from "react";
import axios from "axios";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Tooltip,
Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Tooltip,
Legend
);

function RiskChart() {

const [stats, setStats] = useState({
    total_calls: 0,
    scam_calls: 0,
    safe_calls: 0,
    average_risk: 0,
});

useEffect(() => {
    axios
    .get("http://127.0.0.1:8000/dashboard")
    .then((res) => setStats(res.data));
}, []);

const data = {
    labels: [
    "Total",
    "Scam",
    "Safe",
    "Avg Risk"
    ],

    datasets: [
    {
        label: "Dashboard Statistics",
        data: [
        stats.total_calls,
        stats.scam_calls,
        stats.safe_calls,
        stats.average_risk
        ],
        backgroundColor: [
        "#2563eb",
        "#ef4444",
        "#22c55e",
        "#f59e0b"
        ]
    }
    ]
};

return (
    <div>
    <h2
        style={{
        textAlign: "center",
        color: "white",
        marginBottom: "20px",
        }}
    >
        Dashboard Statistics
    </h2>

    <Bar data={data} />
    </div>
);
}

export default RiskChart;