import React from "react";
import { useNavigate } from "react-router-dom";
import ProductsChart from "../components/ProductsChart";
import ProductsTable from "../components/ProductsTable";

function ProductsPage({ products }) {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate("/")}>
        ← Retour au Tableau de Bord
      </button>

      <div className="detail-content">
        <div style={{ marginBottom: "2rem" }}>
          <ProductsChart data={products} />
        </div>
        <ProductsTable data={products} />
      </div>
    </div>
  );
}

export default ProductsPage;
