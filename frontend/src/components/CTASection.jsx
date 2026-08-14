import React from "react";
import { Link } from "react-router-dom";
import "../styles/CTASection.css";

function CTASection() {
return (
    <section className="cta-section">
    <h2>Ready to Analyze a Call?</h2>

    <p>
        Upload a recording and receive an AI-powered scam analysis in seconds.
    </p>

    <Link to="/analyze">
        <button className="cta-button">
        Analyze Recording
        </button>
    </Link>
    </section>
);
}

export default CTASection;