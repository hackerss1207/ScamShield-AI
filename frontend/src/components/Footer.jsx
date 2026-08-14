import React from "react";
import { FaShieldAlt, FaGithub, FaEnvelope } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
return (
    <footer className="footer">

    <div className="footer-logo">
        <FaShieldAlt />
        <h2>ScamShield AI</h2>
    </div>

    <p>
        AI-Powered Scam Call Detection Platform
    </p>

    <p>
        Built with React • FastAPI • OpenAI Whisper
    </p>

    <div className="footer-contact">
        <FaEnvelope />
        <span>8153879069y@gmail.com</span>
    </div>

    <div className="footer-social">
        <FaGithub />
        <span>GitHub Repository (Coming Soon)</span>
    </div>

    <hr />

    <p className="copyright">
        © 2026 ScamShield AI • Developed by Yash Sharma
    </p>

    </footer>
);
}

export default Footer;