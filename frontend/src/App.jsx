import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import DashboardPage from "./pages/DashboardPage";
import TrendsPage from "./pages/TrendsPage";
import ProductsPage from "./pages/ProductsPage";
import EmployeesPage from "./pages/EmployeesPage";
import CategoriesPage from "./pages/CategoriesPage";
import {
  fetchStats,
  fetchTrends,
  fetchProducts,
  fetchEmployees,
  fetchCategories,
} from "./services/api";

function App() {
  const [stats, setStats] = useState(null);
  const [trends, setTrends] = useState([]);
  const [products, setProducts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      const [
        statsData,
        trendsData,
        productsData,
        employeesData,
        categoriesData,
      ] = await Promise.all([
        fetchStats(),
        fetchTrends(),
        fetchProducts(),
        fetchEmployees(),
        fetchCategories(),
      ]);

      setStats(statsData);
      setTrends(trendsData);
      setProducts(productsData);
      setEmployees(employeesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Chargement...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Navigation />
        <Header />
        <div className="container">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  stats={stats}
                  trends={trends}
                  products={products}
                  employees={employees}
                  categories={categories}
                />
              }
            />
            <Route path="/trends" element={<TrendsPage trends={trends} />} />
            <Route
              path="/products"
              element={<ProductsPage products={products} />}
            />
            <Route
              path="/employees"
              element={<EmployeesPage employees={employees} />}
            />
            <Route
              path="/categories"
              element={<CategoriesPage categories={categories} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
