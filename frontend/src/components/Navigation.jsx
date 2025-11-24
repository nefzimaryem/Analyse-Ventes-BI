import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation() {
  const location = useLocation();

  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className={`nav-brand ${isActive("/")}`}>
          📊 Analyse des Ventes
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive("/")}`}>
              Tableau de Bord
            </Link>
          </li>
          <li>
            <Link to="/trends" className={`nav-link ${isActive("/trends")}`}>
              📈 Tendances
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className={`nav-link ${isActive("/products")}`}
            >
              🏆 Produits
            </Link>
          </li>
          <li>
            <Link
              to="/categories"
              className={`nav-link ${isActive("/categories")}`}
            >
              📦 Catégories
            </Link>
          </li>
          <li>
            <Link
              to="/employees"
              className={`nav-link ${isActive("/employees")}`}
            >
              👤 Employés
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
