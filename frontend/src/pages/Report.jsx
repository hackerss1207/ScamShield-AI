import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
FaArrowLeft,
FaFileAudio,
FaCalendarAlt,
FaShieldAlt,
FaExclamationTriangle,
FaCheckCircle,
FaFileAlt,
FaSearch
} from "react-icons/fa";

import { getReport } from "../services/api";

import "../styles/Report.css";

function Report() {

const { id } = useParams();
const navigate = useNavigate();

const [report, setReport] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


useEffect(() => {

    const loadReport = async () => {

    try {

        setLoading(true);
        setError("");

        const data = await getReport(id);

        console.log("Report Response:", data);

        setReport(data);

    } catch (error) {

        console.error(
        "Report Error:",
        error
        );

        setError(
        error.response?.data?.detail ||
        "Unable to load report."
        );

    } finally {

        setLoading(false);

    }
    };

    loadReport();

}, [id]);


if (loading) {

    return (
    <div className="report-loading">

        <div className="loading-spinner"></div>

        <h2>
        Loading Analysis Report...
        </h2>

        <p>
        Retrieving your analysis results.
        </p>

    </div>
    );
}


if (error) {

    return (
    <div className="report-error">

        <FaExclamationTriangle />

        <h2>
        Unable to Load Report
        </h2>

        <p>
        {error}
        </p>

        <button
        onClick={() => navigate("/history")}
        >
        <FaArrowLeft />
        Back to History
        </button>

    </div>
    );
}


if (!report) {

    return (
    <div className="report-error">

        <FaFileAlt />

        <h2>
        Report Not Found
        </h2>

        <button
        onClick={() => navigate("/history")}
        >
        <FaArrowLeft />
        Back to History
        </button>

    </div>
    );
}


const isSafe = report.status === "Safe";


return (

    <div className="report-page">


      {/* BACK BUTTON */}

    <button
        className="back-report-btn"
        onClick={() => navigate("/history")}
    >

        <FaArrowLeft />

        Back to History

    </button>


      {/* HEADER */}

    <div className="report-title">

        <div>

        <div className="report-label">
            SCAMSHIELD AI
        </div>

        <h1>
            Analysis Report
        </h1>

        <p>
            Detailed security analysis of your
            uploaded call recording.
        </p>

        </div>


        <div
        className={
            isSafe
            ? "status-badge safe-status"
            : "status-badge danger-status"
        }
        >

        {isSafe ? (
            <FaCheckCircle />
        ) : (
            <FaExclamationTriangle />
        )}

        <span>
            {report.status}
        </span>

        </div>

    </div>


      {/* OVERVIEW CARDS */}

    <div className="report-overview">


        {/* FILE */}

        <div className="overview-card">

        <div className="overview-icon blue-icon">
            <FaFileAudio />
          </div>

          <div>

            <span>
              AUDIO FILE
            </span>

            <strong>
              {report.filename}
            </strong>

          </div>

        </div>


        {/* DATE */}

        <div className="overview-card">

          <div className="overview-icon purple-icon">
            <FaCalendarAlt />
          </div>

          <div>

            <span>
              ANALYZED ON
            </span>

            <strong>
              {report.date}
            </strong>

          </div>

        </div>


        {/* STATUS */}

        <div className="overview-card">

          <div
            className={
              isSafe
                ? "overview-icon green-icon"
                : "overview-icon red-icon"
            }
          >

            {isSafe ? (
              <FaShieldAlt />
            ) : (
              <FaExclamationTriangle />
            )}

          </div>

          <div>

            <span>
              SECURITY STATUS
            </span>

            <strong>
              {report.status}
            </strong>

          </div>

        </div>

      </div>


      {/* RISK SCORE */}

      <div className="report-section">

        <div className="section-heading">

          <FaShieldAlt />

          <div>

            <h2>
              Risk Assessment
            </h2>

            <p>
              AI-generated threat assessment
            </p>

          </div>

        </div>


        <div className="risk-container">


          <div className="risk-score-circle">

            <div>

              <strong>
                {report.risk_score}%
              </strong>

              <span>
                Risk Score
              </span>

            </div>

          </div>


          <div className="risk-information">

            <h3>
              {isSafe
                ? "This call appears to be safe."
                : "Potential scam detected."}
            </h3>

            <p>
              ScamShield AI analyzed the conversation
              transcript and evaluated potential scam
              indicators.
            </p>


            <div className="risk-bar">

              <div
                className={
                  isSafe
                    ? "risk-progress safe-progress"
                    : "risk-progress danger-progress"
                }
                style={{
                  width: `${Math.min(
                    Math.max(
                      report.risk_score,
                      0
                    ),
                    100
                  )}%`
                }}
              ></div>

            </div>

            <div className="risk-scale">

              <span>
                Low Risk
              </span>

              <span>
                High Risk
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* DETECTION REASONS */}

      <div className="report-section">

        <div className="section-heading">

          <FaSearch />

        <div>

            <h2>
            Detection Analysis
            </h2>

            <p>
            Indicators identified during analysis
            </p>

        </div>

        </div>


        <div className="reasons-container">

        {report.reasons &&
        report.reasons.length > 0 ? (

            report.reasons.map(
            (reason, index) => (

                <div
                className="reason-item"
                key={index}
                >

                <div className="reason-number">
                    {index + 1}
                </div>

                <div>
                    {reason}
                </div>

                </div>

            )
            )

        ) : (

            <div className="no-reasons">

            <FaCheckCircle />

            <span>
                No suspicious indicators were detected.
            </span>

            </div>

        )}

        </div>

    </div>


      {/* TRANSCRIPT */}

    <div className="report-section">

        <div className="section-heading">

        <FaFileAlt />

        <div>

            <h2>
            Conversation Transcript
            </h2>

            <p>
            Speech converted to text using AI
            </p>

        </div>

        </div>


        <div className="transcript-container">

        <div className="transcript-header">

            <span>
            TRANSCRIPT
            </span>

            <span>
            Whisper AI
            </span>

        </div>


        <div className="transcript-text">

            {report.transcript}

        </div>

        </div>

    </div>


      {/* FOOTER */}

    <div className="report-footer">

        <FaShieldAlt />

        <span>
        ScamShield AI • AI-Powered Scam Detection
        </span>

    </div>

    </div>

);
}

export default Report;