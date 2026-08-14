import React, { useEffect, useState } from "react";
import { getDashboard } from "../services/api";

import {
Chart as ChartJS,
ArcElement,
Tooltip,
Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
ArcElement,
Tooltip,
Legend
);

function AnalyticsChart() {

const [stats, setStats] = useState({
    scam_calls: 0,
    safe_calls: 0,
});

getDashboard()
.then((data) => {
    console.log("Dashboard Response:", data);
    setStats(data);
})
.catch((error) => {
    console.error("Dashboard Error:", error);
});

const data = {
    labels: ["Scam Calls", "Safe Calls"],

    datasets: [
    {
        data: [
        stats.scam_calls,
        stats.safe_calls
        ],

        backgroundColor: [
        "#ef4444",
        "#22c55e"
        ],

        borderWidth: 1,
    },
    ],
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
        Scam vs Safe Calls
    </h2>

    <Pie data={data} />

    </div>

);
}

export default AnalyticsChart;