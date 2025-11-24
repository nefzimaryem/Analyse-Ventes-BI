import React from 'react';
import { formatCurrency } from '../services/api';

function StatsGrid({ stats }) {
  if (!stats) return null;

  const statCards = [
    {
      icon: '💰',
      title: "Chiffre d'Affaires Total",
      value: formatCurrency(stats.total_revenue)
    },
    {
      icon: '🛒',
      title: 'Nombre de Ventes',
      value: stats.total_sales
    },
    {
      icon: '📦',
      title: 'Produits Vendus',
      value: stats.total_products
    },
    {
      icon: '👥',
      title: 'Employés Actifs',
      value: stats.total_employees
    }
  ];

  return (
    <section className="stats-grid">
      {statCards.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-content">
            <h3>{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default StatsGrid;

