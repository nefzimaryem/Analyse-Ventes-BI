import React from "react";
import { useNavigate } from "react-router-dom";
import EmployeesChart from "../components/EmployeesChart";
import EmployeesTable from "../components/EmployeesTable";

function EmployeesPage({ employees }) {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate("/")}>
        ← Retour au Tableau de Bord
      </button>

      <div className="detail-content employees-layout">
        <EmployeesTable data={employees} />
        <div className="chart-container small">
          <EmployeesChart data={employees} />
        </div>
      </div>
    </div>
  );
}

export default EmployeesPage;
