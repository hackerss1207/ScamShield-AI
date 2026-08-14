import React, { useEffect, useState } from "react";
import { getRecentActivity } from "../services/api";
import { Link } from "react-router-dom";

import "../styles/RecentActivity.css";

function RecentActivity() {

const [recent, setRecent] = useState([]);


getRecentActivity()
.then((data) => {
    setRecent(data);
})
.catch((error) => {
    console.error("Recent Activity Error:", error);
});

return (

    <section className="recent-section">

    <h2>🕒 Recent Activity</h2>

    <div className="recent-list">

        {recent.map((item) => (

        <div className="recent-card" key={item.id}>

            <div>

            <h3>{item.file}</h3>

            <p>{item.risk}% Risk</p>

            </div>

            <div>

            <span
                className={
                item.status === "Safe"
                    ? "safe"
                    : "danger"
                }
            >
                {item.status}
            </span>

            <br />

            <Link
                className="view-link"
                to={`/report/${item.id}`}
            >
                View Report →
            </Link>

            </div>

        </div>

        ))}

    </div>

    </section>

);
}

export default RecentActivity;