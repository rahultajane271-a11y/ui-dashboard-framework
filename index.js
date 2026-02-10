const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Scan API
app.get("/scan", (req, res) => {
    const threats = [
        "Stolen credentials detected",
        "Malware toolkit reference found",
        "Credit card dump keywords detected",
        "Illegal passport listing spotted",
        "Hacker forum leak signals",
        "Potential ransomware kit references"
    ];

    const randomThreat = threats[Math.floor(Math.random() * threats.length)];
    const riskScore = Math.floor(Math.random() * 100);

    res.json({
        status: "Scan Completed",
        riskScore,
        findings: randomThreat
    });
});

// Start server
app.listen(PORT, () => {
    console.log('✅ Server running at http://localhost:${PORT}');
});