import React from "react";
import {
FaMicrophoneAlt,
FaRobot,
FaChartLine,
FaLock,
} from "react-icons/fa";

import "../styles/Features.css";

function Features() {
const features = [
    {
    icon: <FaMicrophoneAlt />,
    title: "Speech Recognition",
    description:
        "Convert call recordings into accurate text using Whisper AI.",
    },
    {
    icon: <FaRobot />,
    title: "AI Scam Detection",
    description:
        "Analyze conversations and identify scam patterns intelligently.",
    },
    {
    icon: <FaChartLine />,
    title: "Risk Analysis",
    description:
        "Receive a risk score with detailed explanations.",
    },
    {
    icon: <FaLock />,
    title: "Secure Processing",
    description:
        "Your uploaded recordings are processed securely.",
    },
];

return (
    <section className="features">
    <h2>Why Choose ScamShield AI?</h2>

    <div className="feature-grid">
        {features.map((feature, index) => (
        <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
        </div>
        ))}
    </div>
    </section>
);
}

export default Features;