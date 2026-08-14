import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";
import "../styles/Animations.css";

function About() {
return (
    <motion.div
className="about-page"
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.7 }}
>

    <h1>About ScamShield AI</h1>

    <p className="about-subtitle">
        AI-Powered Scam Call Detection Platform
    </p>

    <div className="about-card">

        <h2>🎯 Our Mission</h2>

        <p>
        ScamShield AI helps users identify fraudulent phone calls
        using Artificial Intelligence, speech recognition, and
        scam pattern analysis. The goal is to protect people from
        financial fraud and social engineering attacks.
        </p>

    </div>

    <div className="about-card">

        <h2>🚀 Key Features</h2>

        <ul>
        <li>AI Speech-to-Text using Whisper</li>
        <li>Scam Risk Score Analysis</li>
        <li>Detection Reasons</li>
        <li>Professional PDF Report Generation</li>
        <li>Modern AI Dashboard</li>
        </ul>

    </div>

    <div className="about-card">

        <h2>🛠 Technology Stack</h2>

        <ul>
        <li>React.js</li>
        <li>FastAPI</li>
        <li>Python</li>
        <li>OpenAI Whisper</li>
        <li>Machine Learning</li>
        </ul>

    </div>

    <div className="about-card">

        <h2>🔮 Future Scope</h2>

        <ul>
        <li>Real-Time Call Detection</li>
        <li>User Login & Authentication</li>
        <li>Cloud Deployment</li>
        <li>Analysis History</li>
        <li>Mobile Application</li>
        </ul>

    </div>

    </motion.div>
);
}

export default About;