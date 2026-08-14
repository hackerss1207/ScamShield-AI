import React from "react";
import "../styles/LoadingScreen.css";

function LoadingScreen() {
return (
    <div className="loading-screen">
    <div className="spinner"></div>

    <h2>🧠 AI is analyzing your recording...</h2>

    <p>Uploading audio...</p>
    <p>Converting speech to text...</p>
    <p>Detecting scam patterns...</p>
    <p>Calculating risk score...</p>
    </div>
);
}

export default LoadingScreen;