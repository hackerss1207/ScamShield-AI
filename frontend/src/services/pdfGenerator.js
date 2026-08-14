import { jsPDF } from "jspdf";

export function generatePDF(result) {
const doc = new jsPDF();

doc.setFont("helvetica", "bold");
doc.setFontSize(22);
doc.text("ScamShield AI", 20, 20);

doc.setFontSize(16);
doc.text("AI Scam Detection Report", 20, 32);

doc.setDrawColor(0);
doc.line(20, 38, 190, 38);

doc.setFont("helvetica", "normal");
doc.setFontSize(12);

doc.text(
    `Date: ${new Date().toLocaleString()}`,
    20,
    50
);

doc.text(
    `Risk Score: ${result.risk_score}%`,
    20,
    62
);

doc.text(
    `Status: ${result.status}`,
    20,
    74
);

doc.setFont("helvetica", "bold");
doc.text("Transcript:", 20, 90);

doc.setFont("helvetica", "normal");

const transcript = doc.splitTextToSize(
    result.transcript,
    170
);

doc.text(transcript, 20, 100);

  let y = 110 + transcript.length * 7;

doc.setFont("helvetica", "bold");

doc.text("Detection Reasons:", 20, y);

y += 10;

doc.setFont("helvetica", "normal");

result.reasons.forEach((reason) => {
    doc.text("• " + reason, 25, y);
    y += 8;
});

doc.save("ScamShield_Report.pdf");
}