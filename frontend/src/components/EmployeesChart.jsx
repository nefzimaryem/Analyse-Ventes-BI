import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { formatCurrency } from '../services/api';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const chartColors = {
  gradient: [
    'rgba(102, 126, 234, 0.8)',
    'rgba(118, 75, 162, 0.8)',
    'rgba(255, 99, 132, 0.8)',
    'rgba(75, 192, 192, 0.8)',
    'rgba(255, 206, 86, 0.8)'
  ]
};

function EmployeesChart({ data }) {
  if (!data || data.length === 0) return null;

  const labels = data.map(item => item.nom_complet);
  const revenues = data.map(item => parseFloat(item.revenue_total));

  const chartData = {
    labels,
    datasets: [
      {
        data: revenues,
        backgroundColor: chartColors.gradient,
        borderColor: '#fff',
        borderWidth: 3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = formatCurrency(context.parsed);
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <div className="chart-container half">
      <h2>👤 Ventes par Employé</h2>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}

export default EmployeesChart;

