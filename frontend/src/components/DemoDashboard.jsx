import React from "react";
import { motion } from "framer-motion";
import "../styles/DemoDashboard.css";

function DemoDashboard() {
return (
    <motion.section
    className="demo-dashboard"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    >
    <h2>Dashboard Preview</h2>

    <p className="demo-subtitle">
        Here's what ScamShield AI generates after analyzing a call.
    </p>

    <div className="dashboard-preview">

        <div className="preview-card">

        <h3>⚠ Risk Score</h3>

        <div className="risk-value">
            82%
        </div>

        <span className="danger">
            Likely Scam
        </span>

        </div>

        <div className="preview-card">

        <h3>📄 Transcript</h3>

        <p>
            "Hello sir, your bank account has been blocked.
            Please verify your OTP immediately..."
        </p>

        </div>

        <div className="preview-card full-width">

        <h3>📋 Detection Reasons</h3>

        <ul>
            <li>OTP Requested</li>
            <li>Urgent Language</li>
            <li>Bank Verification</li>
        </ul>

        </div>

    </div>

    </motion.section>
);
}

export default DemoDashboard;