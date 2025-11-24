import React from "react";
import { useNavigate } from "react-router-dom";
import CategoryChart from "../components/CategoryChart";

function CategoriesPage({ categories }) {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate("/")}>
        ← Retour au Tableau de Bord
      </button>

      <div className="detail-content">
        <CategoryChart data={categories} />
      </div>
    </div>
  );
}

export default CategoriesPage;
