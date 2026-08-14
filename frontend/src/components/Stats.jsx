import React, { useEffect, useState } from "react";
import axios from "axios";

import {
FaPhoneAlt,
FaShieldAlt,
FaCheckCircle,
FaChartLine
} from "react-icons/fa";

import "../styles/Stats.css";

function Stats() {

const [stats, setStats] = useState({
    total_calls: 0,
    scam_calls: 0,
    safe_calls: 0,
    average_risk: 0
});

useEffect(() => {

    axios
    .get("http://127.0.0.1:8000/dashboard")
    .then((response) => {
        setStats(response.data);
    })
    .catch((error) => {
        console.error(error);
    });

}, []);

const cards = [
    {
    icon: <FaPhoneAlt />,
    number: stats.total_calls,
    label: "Calls Analyzed"
    },
    {
    icon: <FaShieldAlt />,
    number: stats.scam_calls,
    label: "Scams Detected"
    },
    {
    icon: <FaCheckCircle />,
    number: stats.safe_calls,
    label: "Safe Calls"
    },
    {
    icon: <FaChartLine />,
    number: `${stats.average_risk}%`,
    label: "Average Risk"
    }
];

return (
    <section className="stats">

    {cards.map((item, index) => (

        <div className="stat-card" key={index}>

        <div className="stat-icon">
            {item.icon}
        </div>

        <h2>{item.number}</h2>

        <p>{item.label}</p>

        </div>

    ))}

    </section>
);
}

export default Stats;