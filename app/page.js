"use client";
import FinanceForm from "./components/FinanceForm";
import InsightResult from "./components/InsightResult";
import FinanceChart from "./components/FinanceChart";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

export default function Home() {
  const [insight, setInsight] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);
    setFormData(data);
    try {
      const res = await axios.post("/api/analyze", data);
      setInsight(res.data);
    } catch (err) {
      setInsight({ text: "Gagal mendapatkan insight dari AI." });
    }
    setLoading(false);
  };

  React.useEffect(() => {
    // Set favicon
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = "/finance-svgrepo-com.svg";
    document.head.appendChild(link);

    // Set page title
    const prevTitle = document.title;
    document.title = "Personal Finance Advisor - IBM Granite";

    return () => {
      document.head.removeChild(link);
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center mb-4 justify-content-center">
        <img
          src="/finance-svgrepo-com.svg"
          alt="Finance SVG"
          style={{ width: "40px", height: "auto", marginRight: "16px" }}
        />
        <h2 className="mb-0 text-center">Personal Finance Advisor - IBM Granite</h2>
      </div>
      <FinanceForm onSubmit={handleSubmit} />
      {loading && <div className="mt-3 alert alert-info">Sedang menganalisis data...</div>}
      <InsightResult insight={insight} />
      <FinanceChart data={formData} />
      <footer className="mt-5 text-center text-muted">
        &copy; {new Date().getFullYear()} &mdash; Made by <a href="https://github.com/IbnnuuS" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>IbnnuuS</a>
      </footer>
    </div>
  );
}
