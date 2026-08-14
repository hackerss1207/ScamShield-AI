import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import ResultCard from "../components/ResultCard";

function ReportDetails() {

const { id } = useParams();

const [report, setReport] = useState(null);

useEffect(() => {

    axios
    .get(`http://127.0.0.1:8000/history/${id}`)
    .then((response) => {
        setReport(response.data);
    })
    .catch((error) => {
        console.error(error);
    });

}, [id]);

if (!report) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
}

return (
    <div style={{ width: "90%", maxWidth: "1200px", margin: "40px auto" }}>

    <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Analysis Report
    </h1>

    <ResultCard
        result={report}
        showDownload={true}
    />

    </div>
);
}

export default ReportDetails;