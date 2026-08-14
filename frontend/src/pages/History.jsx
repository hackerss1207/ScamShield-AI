import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHistory } from "../services/api";

import "../styles/History.css";

function History() {
const [historyData, setHistoryData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
    const loadHistory = async () => {
    try {
        setLoading(true);
        setError("");

        const data = await getHistory();

        console.log("History Response:", data);

        setHistoryData(data);
    } catch (error) {
        console.error("History Error:", error);

        setError(
        error.response?.data?.detail ||
        "Unable to load history."
        );
    } finally {
        setLoading(false);
    }
    };

    loadHistory();
}, []);

return (
    <div className="history-page">

    <h1>Analysis History</h1>

    <p className="history-subtitle">
        View your previous scam call analyses.
    </p>

    {loading && (
        <div className="history-message">
        Loading history...
        </div>
    )}

    {!loading && error && (
        <div className="history-error">
        {error}
        </div>
    )}

    {!loading && !error && historyData.length === 0 && (
        <div className="history-message">
        No analysis history found.
        </div>
    )}

    {!loading && !error && historyData.length > 0 && (
        <div className="history-table">

        <div className="table-header">
            <span>Audio File</span>
            <span>Risk</span>
            <span>Status</span>
            <span>Date</span>
            <span>Action</span>
        </div>

        {historyData.map((item) => (
            <div
            key={item.id}
            className="table-row"
            >

            <span>
                {item.file}
            </span>

            <span>
                {item.risk}%
            </span>

            <span
                className={
                item.status === "Safe"
                    ? "safe"
                    : "danger"
                }
            >
                {item.status}
            </span>

            <span>
                {item.date}
            </span>

            <Link to={`/report/${item.id}`}>
                <button className="view-btn">
                View Report
                </button>
            </Link>

            </div>
        ))}

        </div>
    )}

    </div>
);
}

export default History;