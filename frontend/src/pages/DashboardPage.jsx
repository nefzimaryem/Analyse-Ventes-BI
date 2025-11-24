import React from "react";
import { useNavigate } from "react-router-dom";
import StatsGrid from "../components/StatsGrid";
import TrendsChart from "../components/TrendsChart";
import ProductsChart from "../components/ProductsChart";
import EmployeesChart from "../components/EmployeesChart";
import CategoryChart from "../components/CategoryChart";
import ProductsTable from "../components/ProductsTable";
import EmployeesTable from "../components/EmployeesTable";

function DashboardPage({ stats, trends, products, employees, categories }) {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <StatsGrid stats={stats} />

      <section className="charts-section">
        <div
          className="chart-clickable"
          onClick={() => navigate("/trends")}
          style={{ cursor: "pointer" }}
          title="Cliquez pour voir les détails"
        >
          <TrendsChart data={trends} />
        </div>

        <div className="charts-row">
          <div
            className="chart-clickable"
            onClick={() => navigate("/products")}
            style={{ cursor: "pointer" }}
            title="Cliquez pour voir les détails"
          >
            <ProductsChart data={products} />
          </div>

          <div
            className="chart-clickable"
            onClick={() => navigate("/employees")}
            style={{ cursor: "pointer" }}
            title="Cliquez pour voir les détails"
          >
            <EmployeesChart data={employees} />
          </div>
        </div>

        <div
          className="chart-clickable"
          onClick={() => navigate("/categories")}
          style={{ cursor: "pointer" }}
          title="Cliquez pour voir les détails"
        >
          <CategoryChart data={categories} />
        </div>
      </section>

      <section className="tables-section">
        <ProductsTable data={products} />
        <EmployeesTable data={employees} />
      </section>
    </div>
  );
}

export default DashboardPage;
