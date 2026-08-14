import React from "react";
import { FaShieldAlt } from "react-icons/fa";
import { FaMicrophone } from "react-icons/fa";
import { FaRobot } from "react-icons/fa";

import "../styles/Hero.css";

function Hero() {
return (
    <section className="hero">

    <div className="hero-content">

        <FaShieldAlt className="hero-logo" />

        <h1>ScamShield AI</h1>

        <h2>AI Powered Scam Call Detection Platform</h2>

        <p>
        Protect yourself from fraudulent phone calls using
        Artificial Intelligence, Speech Recognition and
        Natural Language Processing.
        </p>

        <div className="hero-features">

        <span>
            <FaMicrophone />
            Whisper AI
        </span>

        <span>
            <FaRobot />
            Machine Learning
        </span>

        <span>
            🧠 NLP
        </span>

        </div>

        <button className="hero-btn">
        Analyze Recording
        </button>
    </div>

    </section>
);
}

export default Hero;