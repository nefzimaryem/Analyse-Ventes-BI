import React from "react";
import { useNavigate } from "react-router-dom";
import TrendsChart from "../components/TrendsChart";

function TrendsPage({ trends }) {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate("/")}>
        ← Retour au Tableau de Bord
      </button>

      <div className="detail-content">
        <TrendsChart data={trends} />
      </div>
    </div>
  );
}

export default TrendsPage;
