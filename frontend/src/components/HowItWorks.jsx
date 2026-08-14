import React from "react";
import { motion } from "framer-motion";
import {
FaUpload,
FaMicrophone,
FaBrain,
FaFilePdf
} from "react-icons/fa";

import "../styles/HowItWorks.css";

const steps = [
{
    icon: <FaUpload />,
    title: "Upload Audio",
    desc: "Upload a recorded phone call."
},
{
    icon: <FaMicrophone />,
    title: "Speech Recognition",
    desc: "Whisper AI converts speech into text."
},
{
    icon: <FaBrain />,
    title: "Scam Detection",
    desc: "AI detects scam keywords and assigns a risk score."
},
{
    icon: <FaFilePdf />,
    title: "Download Report",
    desc: "Generate a professional PDF analysis report."
}
];

function HowItWorks() {
return (
    <section className="how-section">

    <h2>How ScamShield AI Works</h2>

    <div className="how-grid">

        {steps.map((step, index) => (

        <motion.div
            key={index}
            className="how-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
        >

            <div className="how-icon">
            {step.icon}
            </div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

        </motion.div>

        ))}

    </div>

    </section>
);
}

export default HowItWorks;